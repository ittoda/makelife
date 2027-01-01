# MAKE LIFE · 만남의 광장 시제품 (실제 게임과 별개)

- 시제품 페이지(Claude 아티팩트): slug `1eb1ba17-8095-4118-821a-d0518613613d`
  https://claude.ai/artifact/4nqRVZA6wQro3Q5D1LcohE
- 고칠 곳: `tpl.html` (코드·화면). `data.json` = 캐릭터 39명 기본 그림·방 대표 그림 5장·성별. 손대지 않아요.
- `assets/` = MAKE LIFE에서 뽑은 그림(옷·신발·액세서리 `wear/<id>.json`, 집 전체 방 `rooms/h<집>_<방>.webp` + `rooms.json`). `tools/make_assets.py`로 다시 만들 수 있어요. 아티팩트에는 index.html과 함께 assets도 올라가 있어요. 평소엔 index.html만 다시 올리면 돼요(patch).
- 시험은 로컬 http 서버(127.0.0.1:8765)로 열어요(assets를 fetch하기 때문).
- 만들기: `python3 plaza/build.py` → `plaza/index.html` + 문법 확인
- 시험: `python3 plaza/tools/qa.py /tmp/plaza_qa` → 스크린샷 + 마지막 줄 RESULT/ERRORS
- 이 가지(proto-plaza)는 배포되지 않아요. main(실제 게임)에는 절대 합치지 않아요.
- 토큰은 시제품용 가짜(시작 💎1,000). 상품·가격은 MAKE LIFE 부티크(BTQ)와 같아요.
- 데이트·결혼은 「나」에서 성인 인증을 켠 경우만, 안내·헤어지기·신고·차단 필수.
- 규칙(사용자가 정함): 광장·복도는 인사만 / 가게 안(meet:true)에서만 친구 신청(수락·거절) / 같은 사람 3번 거절 시 더 신청 불가 / 벤치에 나란히 앉아 「말 걸기」 후 신청 가능(광장 제외)
- 변경 기록: CHANGELOG.md
