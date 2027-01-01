# MAKE LIFE · 만남의 광장 시제품 (실제 게임과 별개)

- 시제품 페이지(Claude 아티팩트): slug `1eb1ba17-8095-4118-821a-d0518613613d`
  https://claude.ai/artifact/4nqRVZA6wQro3Q5D1LcohE
- 고칠 곳: `tpl.html` (코드·화면). `data.json` = 캐릭터 39명 그림(MAKE LIFE에서 뽑은 것)과 방 그림 5장. 손대지 않아요.
- 만들기: `python3 plaza/build.py` → `plaza/index.html` + 문법 확인
- 시험: `python3 plaza/tools/qa.py /tmp/plaza_qa` → 스크린샷 + 마지막 줄 RESULT/ERRORS
- 이 가지(proto-plaza)는 배포되지 않아요. main(실제 게임)에는 절대 합치지 않아요.
- 규칙(사용자가 정함): 광장·복도는 인사만 / 가게 안(meet:true)에서만 친구 신청(수락·거절) / 같은 사람 3번 거절 시 더 신청 불가 / 벤치에 나란히 앉아 「말 걸기」 후 신청 가능(광장 제외)
- 변경 기록: CHANGELOG.md
