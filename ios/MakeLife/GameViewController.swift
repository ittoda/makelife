import UIKit
import WebKit
import GoogleMobileAds
import AppTrackingTransparency
import StoreKit

/// 게임(index.html)을 앱 안에 넣어 두고 WKWebView로 실행해요. 인터넷 없이도 돌아가요.
final class GameViewController: UIViewController, WKNavigationDelegate, WKUIDelegate, UIScrollViewDelegate, WKScriptMessageHandler, FullScreenContentDelegate {
    func viewForZooming(in scrollView: UIScrollView) -> UIView? { nil }
    private var webView: WKWebView!

    override var preferredStatusBarStyle: UIStatusBarStyle { .darkContent }

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = UIColor(red: 0.95, green: 0.91, blue: 1.0, alpha: 1)

        let config = WKWebViewConfiguration()
        config.websiteDataStore = .default()          // 저장 데이터(localStorage) 유지
        config.allowsInlineMediaPlayback = true
        config.mediaTypesRequiringUserActionForPlayback = []
        // 📺 게임에서 window.MLAdsNative.show() 를 부르면 광고를 보여 줘요
        config.userContentController.add(self, name: "mlad")
        // 📥 인생 앨범 사진을 사진첩(사진 앱)에 저장해요: window.webkit.messageHandlers.mlsave.postMessage(dataURL)
        config.userContentController.add(self, name: "mlsave")
        // 💎 토큰 인앱 결제 (StoreKit 2): window.webkit.messageHandlers.mliap.postMessage({act, ...})
        config.userContentController.add(self, name: "mliap")
        // ⭐ Apple 공식 별점 창: window.webkit.messageHandlers.mlrate.postMessage(1) (실제로 뜰지는 Apple이 1년 3번까지 정해요)
        config.userContentController.add(self, name: "mlrate")
        config.userContentController.addUserScript(WKUserScript(
            source: "window.MLAdsNative={show:function(){window.webkit.messageHandlers.mlad.postMessage('show')}};",
            injectionTime: .atDocumentStart, forMainFrameOnly: true))

        webView = WKWebView(frame: .zero, configuration: config)
        webView.navigationDelegate = self
        webView.uiDelegate = self
        webView.isOpaque = false
        webView.backgroundColor = .clear
        webView.scrollView.bounces = false
        webView.scrollView.minimumZoomScale = 1   // 연타해도 확대·화면 이동 없게
        webView.scrollView.maximumZoomScale = 1
        webView.scrollView.pinchGestureRecognizer?.isEnabled = false
        webView.scrollView.delegate = self
        webView.scrollView.contentInsetAdjustmentBehavior = .never
        webView.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(webView)

        let g = view.safeAreaLayoutGuide
        NSLayoutConstraint.activate([
            webView.topAnchor.constraint(equalTo: g.topAnchor),
            webView.bottomAnchor.constraint(equalTo: view.bottomAnchor),
            webView.leadingAnchor.constraint(equalTo: view.leadingAnchor),
            webView.trailingAnchor.constraint(equalTo: view.trailingAnchor),
        ])

        prepareAndLoad()
        loadAd()
        iap.start()
    }

    override func viewDidAppear(_ animated: Bool) {
        super.viewDidAppear(animated)
        // 광고 추적 허용 여부를 한 번 물어봐요 (거절해도 광고·게임 모두 그대로 돼요)
        DispatchQueue.main.asyncAfter(deadline: .now() + 1.5) {
            if ATTrackingManager.trackingAuthorizationStatus == .notDetermined {
                ATTrackingManager.requestTrackingAuthorization { _ in }
            }
        }
    }

    // MARK: - 📺 보상형 광고 (AdMob)
    // 실제 AdMob 보상형 광고 단위 (reward_token)
    private static let adUnit = "ca-app-pub-7047092305393181/3120706403"
    private var rewarded: RewardedAd?
    private var adLoading = false, adPending = false, adEarned = false

    private func js(_ code: String) { webView.evaluateJavaScript(code, completionHandler: nil) }
    private lazy var iap = IAPManager { [weak self] code in self?.js(code) }

    private func loadAd() {
        if adLoading || rewarded != nil { return }
        adLoading = true
        RewardedAd.load(with: Self.adUnit, request: Request()) { [weak self] ad, error in
            guard let self = self else { return }
            self.adLoading = false
            self.rewarded = ad
            self.rewarded?.fullScreenContentDelegate = self
            if self.adPending {
                self.adPending = false
                if ad != nil { self.showAd() } else { self.js("window.mlAdNone&&mlAdNone()") }
            }
        }
    }

    private func showAd() {
        guard let ad = rewarded else { adPending = true; loadAd(); return }
        rewarded = nil
        adEarned = false
        ad.present(from: self) { [weak self] in self?.adEarned = true }
    }

    func userContentController(_ c: WKUserContentController, didReceive message: WKScriptMessage) {
        if message.name == "mlad" { showAd() }
        if message.name == "mlsave", let s = message.body as? String { savePhoto(s) }
        if message.name == "mliap" { iap.receive(message.body) }
        if message.name == "mlrate", let scene = view.window?.windowScene { SKStoreReviewController.requestReview(in: scene) }
    }

    // MARK: - 📥 사진첩에 저장
    private func savePhoto(_ dataURL: String) {
        let b64 = dataURL.components(separatedBy: ",").last ?? ""
        guard let data = Data(base64Encoded: b64), let img = UIImage(data: data) else {
            js("window.mlSaveDone&&mlSaveDone(false)"); return
        }
        UIImageWriteToSavedPhotosAlbum(img, self, #selector(photoSaved(_:didFinishSavingWithError:contextInfo:)), nil)
    }

    @objc private func photoSaved(_ image: UIImage, didFinishSavingWithError error: Error?, contextInfo: UnsafeRawPointer) {
        js("window.mlSaveDone&&mlSaveDone(\(error == nil))")
    }

    func adDidDismissFullScreenContent(_ ad: FullScreenPresentingAd) {
        js("window.mlAdDone&&mlAdDone(\(adEarned))")
        loadAd()
    }

    func ad(_ ad: FullScreenPresentingAd, didFailToPresentFullScreenContentWithError error: Error) {
        js("window.mlAdDone&&mlAdDone(false)")
        loadAd()
    }

    // MARK: - 최신 게임 받기
    // 인터넷이 되면 서버의 최신 index.html을 받아 앱 안 폴더에 저장하고, 안 되면 저장된(또는 앱에 넣어 둔) 게임을 실행해요.
    // 항상 같은 위치(Application Support/www/index.html)에서 열어서 저장 데이터가 갈라지지 않아요.
    private static let remoteURL = URL(string: "https://makelife.onrender.com/index.html")!
    private var loaded = false

    private var cacheFile: URL {
        let dir = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0]
            .appendingPathComponent("www", isDirectory: true)
        try? FileManager.default.createDirectory(at: dir, withIntermediateDirectories: true)
        return dir.appendingPathComponent("index.html")
    }

    private func prepareAndLoad() {
        let fm = FileManager.default
        let build = Bundle.main.infoDictionary?["CFBundleVersion"] as? String ?? "0"
        let key = "bundledCopiedForBuild"
        // 처음 실행했거나 앱이 스토어에서 업데이트됐으면 앱에 넣어 둔 게임으로 덮어써요.
        if !fm.fileExists(atPath: cacheFile.path) || UserDefaults.standard.string(forKey: key) != build,
           let bundled = Bundle.main.url(forResource: "index", withExtension: "html", subdirectory: "www") {
            try? fm.removeItem(at: cacheFile)
            try? fm.copyItem(at: bundled, to: cacheFile)
            UserDefaults.standard.set(build, forKey: key)
        }

        var req = URLRequest(url: Self.remoteURL, cachePolicy: .reloadIgnoringLocalCacheData, timeoutInterval: 8)
        req.setValue("MakeLife-iOS", forHTTPHeaderField: "User-Agent")
        URLSession.shared.dataTask(with: req) { [weak self] data, resp, _ in
            guard let self = self else { return }
            if let data = data, (resp as? HTTPURLResponse)?.statusCode == 200, data.count > 50_000,
               let html = String(data: data, encoding: .utf8), html.contains("MAKE LIFE"), html.contains("</html>") {
                try? data.write(to: self.cacheFile, options: .atomic)
            }
            DispatchQueue.main.async { self.loadGame() }   // 받았으면 최신으로, 못 받았으면 저장본으로
        }.resume()

        // 인터넷이 느리면 3초만 기다리고 저장본으로 먼저 시작해요 (새 버전은 다음 실행 때 적용).
        DispatchQueue.main.asyncAfter(deadline: .now() + 3) { [weak self] in self?.loadGame() }
    }

    private func loadGame() {
        guard !loaded else { return }
        loaded = true
        let f = cacheFile
        webView.loadFileURL(f, allowingReadAccessTo: f.deletingLastPathComponent())
    }

    // 바깥 링크(개인정보처리방침 등)는 사파리로 열어요.
    func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction,
                 decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        if let url = action.request.url, let s = url.scheme?.lowercased(),
           ["http", "https", "mailto", "tel"].contains(s), action.navigationType == .linkActivated {
            UIApplication.shared.open(url)
            decisionHandler(.cancel)
            return
        }
        decisionHandler(.allow)
    }

    // window.open(...)도 사파리로.
    func webView(_ webView: WKWebView, createWebViewWith configuration: WKWebViewConfiguration,
                 for action: WKNavigationAction, windowFeatures: WKWindowFeatures) -> WKWebView? {
        if let url = action.request.url { UIApplication.shared.open(url) }
        return nil
    }

    // alert / confirm 지원
    func webView(_ webView: WKWebView, runJavaScriptAlertPanelWithMessage message: String,
                 initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping () -> Void) {
        let a = UIAlertController(title: nil, message: message, preferredStyle: .alert)
        a.addAction(UIAlertAction(title: "OK", style: .default) { _ in completionHandler() })
        present(a, animated: true)
    }

    func webView(_ webView: WKWebView, runJavaScriptConfirmPanelWithMessage message: String,
                 initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping (Bool) -> Void) {
        let a = UIAlertController(title: nil, message: message, preferredStyle: .alert)
        a.addAction(UIAlertAction(title: "Cancel", style: .cancel) { _ in completionHandler(false) })
        a.addAction(UIAlertAction(title: "OK", style: .default) { _ in completionHandler(true) })
        present(a, animated: true)
    }

    // 웹뷰가 메모리 부족으로 꺼지면 다시 불러와요.
    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) { webView.reload() }
}
