# MAKE LIFE 자동 점검 도구

- `python3 tools/qa/monkey.py ko` — 아무 버튼이나 50번 넘게 눌러 보는 테스트 (언어 코드: ko,en,ja,zh,tw,ru,fr,de,it,ar,es,pt,id,vi,th,tr)
- `python3 tools/qa/timeflow.py ja 90` — 게임 시간을 길게 흘려 보는 테스트
- `python3 tools/qa/deep.py` — 제1~5인생 6가지 상황 × 모든 탭 화면 점검 (/tmp/qa/deep 에 스크린샷)
- `python3 tools/qa/arw.py` — 화살표 빼기 미니게임 터치 테스트

모두 Playwright(Chromium)가 필요해요.
- `python3 tools/qa/slot.py` — 메인↔세컨 캐릭터 왔다 갔다 점검 (기록이 섞이지 않는지, 토큰 공유, 출석 중복 방지)
- `python3 tools/qa/swap.py` — 나라·인생 단계가 다른 두 캐릭터를 12번 왕복하며 집·가족·탈것·부티크·대출이 섞이지 않는지 점검
