import Foundation
import StoreKit

// 💎 토큰 인앱 결제 (StoreKit 2 · 소모성 상품)
// 게임(JS) ↔ 앱 흐름
//   JS → mliap {act:"products"}        : 상품 가격을 보내 달라
//   JS → mliap {act:"buy", id:"..."}   : 결제 시작
//   앱 → window.mlIapProducts([{id, price}])
//   앱 → window.mlIapDone(productID, transactionID)  : 결제 완료 (애플 서명 확인됨)
//   JS → mliap {act:"fin", tx:"..."}   : 게임이 토큰 지급·저장을 끝냈으니 거래를 마감해도 된다
//   앱 → window.mlIapFail("cancel" | "pending" | "error")
// 거래는 게임이 토큰을 넣고 저장한 뒤에만 마감(finish)해요. 중간에 앱이 꺼져도 다음 실행 때 다시 전달돼요.
@MainActor
final class IAPManager {
    static let productIDs = [
        "com.makelife.game.tok100",
        "com.makelife.game.tok550",
        "com.makelife.game.tok3000",
        "com.makelife.game.tok6600",
    ]

    private let send: (String) -> Void
    private var products: [String: Product] = [:]
    private var waiting: [UInt64: Transaction] = [:]   // 게임 지급 확인을 기다리는 거래
    private var updates: Task<Void, Never>?

    init(send: @escaping (String) -> Void) { self.send = send }

    func start() {
        updates = Task { [weak self] in
            for await r in Transaction.updates { await self?.handle(r) }
        }
        Task { [weak self] in
            await self?.loadProducts()
            for await r in Transaction.unfinished { await self?.handle(r) }
        }
    }

    // MARK: 게임에서 온 메시지
    func receive(_ body: Any) {
        guard let d = body as? [String: Any], let act = d["act"] as? String else { return }
        switch act {
        case "products":
            if products.isEmpty { Task { await loadProducts() } } else { pushProducts() }
            redeliver()
        case "buy":
            if let id = d["id"] as? String { Task { await buy(id) } }
        case "fin":
            if let s = d["tx"] as? String { finish(s) }
        default: break
        }
    }

    private func loadProducts() async {
        do {
            let list = try await Product.products(for: Self.productIDs)
            for p in list { products[p.id] = p }
        } catch {}
        pushProducts()
    }

    private func pushProducts() {
        let arr = products.values.map { ["id": $0.id, "price": $0.displayPrice] }
        guard let data = try? JSONSerialization.data(withJSONObject: arr),
              let json = String(data: data, encoding: .utf8) else { return }
        send("window.mlIapProducts&&window.mlIapProducts(\(json))")
    }

    private func buy(_ id: String) async {
        if products[id] == nil { await loadProducts() }
        guard let p = products[id] else { fail("error"); return }
        do {
            let result = try await p.purchase()
            switch result {
            case .success(let v): await handle(v)
            case .userCancelled: fail("cancel")
            case .pending: fail("pending")
            @unknown default: fail("error")
            }
        } catch { fail("error") }
    }

    private func handle(_ v: VerificationResult<Transaction>) async {
        guard case .verified(let t) = v else { return }          // 애플 서명이 확인된 거래만
        if t.revocationDate != nil { await t.finish(); return }    // 환불·취소된 거래는 지급하지 않아요
        guard Self.productIDs.contains(t.productID) else { await t.finish(); return }
        waiting[t.id] = t
        deliver(t)
    }

    private func deliver(_ t: Transaction) {
        send("window.mlIapDone&&window.mlIapDone('\(t.productID)','\(t.id)')")
    }

    private func redeliver() { for t in waiting.values { deliver(t) } }

    private func finish(_ s: String) {
        guard let id = UInt64(s), let t = waiting[id] else { return }
        waiting[id] = nil
        Task { await t.finish() }
    }

    private func fail(_ r: String) { send("window.mlIapFail&&window.mlIapFail('\(r)')") }
}
