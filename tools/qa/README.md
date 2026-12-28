# MAKE LIFE 자동 점검 도구

- `python3 tools/qa/monkey.py ko` — 아무 버튼이나 50번 넘게 눌러 보는 테스트 (언어 코드: ko,en,ja,zh,tw,ru,fr,de,it,ar,es,pt,id,vi,th,tr)
- `python3 tools/qa/timeflow.py ja 90` — 게임 시간을 길게 흘려 보는 테스트
- `python3 tools/qa/deep.py` — 제1~5인생 6가지 상황 × 모든 탭 화면 점검 (/tmp/qa/deep 에 스크린샷)
- `python3 tools/qa/arw.py` — 화살표 빼기 미니게임 터치 테스트

모두 Playwright(Chromium)가 필요해요.
- `python3 tools/qa/onech.py ko` — (v0.30.63~) 새 플레이어는 캐릭터 1명만: 다른 캐릭터를 눌러도 새로 안 만들어지고 이어하기만 되는지
- `python3 tools/qa/refund.py ko` — (v0.30.64~) 예전에 두 캐릭터가 있던 플레이어에게 💎500을 한 번만 돌려드리고 두 기록은 그대로 이어지는지
- `python3 tools/qa/slot.py` — (점검 전용 스위치 life_qa2로 두 캐릭터 전환 코드 확인) 메인↔세컨 캐릭터 왔다 갔다 점검 (기록이 섞이지 않는지, 토큰 공유, 출석 중복 방지)
- `python3 tools/qa/swap.py` — 나라·인생 단계가 다른 두 캐릭터를 12번 왕복하며 집·가족·탈것·부티크·대출이 섞이지 않는지 점검
- `python3 tools/qa/slot2.py` — 창(미니게임·상점·부티크)이 열린 채 캐릭터 전환, 한쪽만 처음부터 다시, 오프라인 수입 상한, 다음 인생에서 유지되는 것 점검
- monkey.py 결과의 `missed`(못 누른 횟수)가 `clicks`보다 훨씬 크면 어떤 창이 화면을 가리고 있다는 뜻이에요 (`overlays` 참고)
- `python3 tools/qa/infov.py pl,de,ru,fr 360` — (v0.30.76~) 카드의 제목·설명 글자가 오른쪽 버튼 열 밑으로 넘치는지 언어별·화면 폭별 점검 (빈 {} 이면 정상)
- `python3 tools/qa/minigame.py ko,de,ar 360` — (v0.30.83~) 미니게임 8종을 실제로 끝까지 풀어 보고(정답·타이밍 맞춰 누르기), 결과 화면의 「+금액 벌었어요」가 실제로 늘어난 돈과 같은지·창이 화면 밖으로 넘치는지 점검 (/tmp/qa/mg 에 스크린샷)
- `python3 tools/qa/i18nkeys.py` — (v0.30.83~) 소스의 T_/Tf_ 한국어 키가 언어별 표에 빠짐없이 있는지 (언어마다 0이면 정상)
- `python3 tools/qa/layout.py ko,de,fr 360,390 [shot]` — (v0.30.83~) 첫 화면·상단 카드·모든 탭·부티크·토큰 상점에서 글자 잘림(CLIP/ELLIP)·화면 밖(OUT)·버튼 글자 3줄 이상(BTN3) 찾기
- `python3 tools/qa/switch.py hi` — (v0.30.85~) 첫 화면 「보관 갈아타기」(💎300): 안내창 제목이 지금 캐릭터 이름인지, 예전 세컨 보상 💎500이 잘못 들어오지 않는지, 보관한 인생으로 무료 복귀·새로고침 유지
