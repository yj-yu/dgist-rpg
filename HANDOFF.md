# HANDOFF: DGIST RPG

대구경북과학기술원(DGIST) 현풍캠퍼스 3D 캠퍼스 RPG. 2026-12-03 공용 템플릿(경북대 RPG 엔진)으로 시작해 같은 날 실제 지도로 바꾸고, KAIST RPG(yj-yu/kaist-rpg)의 GTA식 놀이를 시립대 RPG(yj-yu/UOS-rpg)의 이식본에서 그대로 옮겼다.

## 지금 상태
- 공개 주소: https://yj-yu.github.io/dgist-rpg/ (main push → `.github/workflows/pages.yml` 배포. Settings → Pages → Source가 GitHub Actions)
- 지도: OSM + Terrarium 고도(`tools/site.json` 원점 128.4555E, 35.7050N, 범위 128.4455~128.4655E, 35.6985~35.7125N). 건물 21채가 모두 캠퍼스 안.
- 게임: 걷기, 건물 카드(E), 경험치와 칭호, 퀘스트, 역할 다섯(새내기, 대학원생, 로봇 동아리원, 교직원, 저녁 산책객)과 명소 다섯(정문 나침반 조형물, 시간의 공원, 축구장, 큰 나무 쉼터, 상동지), KAIST식 사람 모델, 주먹(F), 차 타기와 차 뺏기(E), 운전, 차종 넷과 로드스터, 경찰과 수배 별, 보행자 싸움, DGIST 셔틀 운전 알바(정문 회전교차로에서 시작), 영어판(`?lang=en`), 품질 단계(`?gfx=low|mid|high`).

## 지도 메모
- OSM에 DGIST 캠퍼스 경계가 없다. `site.json`의 `campus_poly`(경위도)는 순환도로, 생활관, 운동장, 시간의 공원, 정문을 감싸게 OSM 길 모양을 보고 손으로 그렸다. `build_campus.py`는 `campus_relation` → `campus_way` → `campus_poly` 순으로 쓴다.
- OSM에 있는 DGIST 건물은 적다. E1~E7은 한 덩어리 빗 모양 건물(OSM 이름 "대구경북과학기술원 강의동")이라 "컨실리언스홀과 학과동"(d "E1~E7") 하나로 둔다. E8 학술정보관, R2, R3, R4, 연구행정동, 창업지원센터, 생활관 11동(OSM building=dormitory, 이름 없음)은 `overrides`(이름 또는 OSM way id)로 이름과 영어를 붙였다.
- 스포츠센터는 OSM에 건물 윤곽 없이 "종합체육관" 시설 면만 있어 `area_buildings`로 그 면을 3층 건물로 세운다.
- 아직 OSM에 없는 것: R1, R5~R7, 대학본부와 컨벤션홀, 어린이집 등. 누군가 OSM에 올리면 `python3 tools/fetch_osm.py && python3 tools/build_campus.py` 로 다시 만든다(data/raw 지우고). 건물 순서가 바뀌면 저장(건물 키)은 d 또는 osm id라 안전하다.

## 파일
| 파일 | 내용 |
| --- | --- |
| `school.js` | 학교 설정: 이름, 색, 칭호, 퀘스트(kind 또는 이름 정규식 rx), 시작 자리 start/yaw(정문 안쪽에서 회전교차로 쪽), 셔틀 `shuttle`(이름, 도는 고리, 정류장) |
| `campus-gta.js` | KAIST 모듈이 기대하는 고리를 이 지도로 채움: `K.walkHeightAt`, `K.roadAt`(20m 격자), 물 빈 값, `K.createShuttleRoute`(SCHOOL.shuttle), 서버 없을 때 `K.net` 빈 함수. 시립대 `uos-gta.js`에서 학교 이름을 뺀 것 |
| `campus-traffic.js` | `window.CampusTraffic`(차 고리 east/west/north/research/clinic/southwest/forecourt, 교차점, 택시, 세워 둔 차, `types` 차도 종류)와 `window.CampusPeople`(보행자 모이는 건물). DGIST 순환도로는 tertiary라 `types`에 넣었다. 고리는 `python3 tools/traffic_loops.py residential,unclassified,service,tertiary,tertiary_link,secondary` 출력에서 골랐다 |
| `player.js`, `combat.js`, `vehicles.js`, `wanted.js`, `shuttle-job.js`, `fleet-*.js`, `campus-olev-model.js`, `ui.js`, `ui.css`, `content/vehicles/distance.json` | KAIST RPG(main cdaf06f)에서 시립대 RPG가 옮긴 것을 복사. 바꾼 곳: 시작 자리, 저장 키, 셔틀 이름과 표기를 `window.SCHOOL`에서 읽기, 카메라 처음 방향 `yaw + π`, vehicles.js의 `CampusTraffic.types`, ui.css 색 변수 `--c1/--c2` |
| `world.js`, `rpg.js`, `roles.js`, `main.js`, `i18n.js` | 지거국 공용 엔진(경북대 RPG). roles.js는 역할 줄을 퀘스트 칸 바로 뒤에 붙이게만 바꿈(KAIST HUD에 맞춤) |
| `content/roles.json` | 역할과 명소(ko + en). 명소 좌표는 OSM 면 이름(area)으로 찾는다 |
| `content/facts.json` | 공개 자료로 확인한 학교 이야기 10개, 건물 종류별 장면. 출처 `docs/CONTENT.md` |
| `tests/boot.js`, `tests/gta.js` | 부팅(데스크톱, 휴대폰 영어판), 차종, 차 뺏기, 운전 |

## 다음 할 일
1. 그래픽: 컨실리언스홀 빗 모양 건물의 창과 유리 복도, 학술정보관의 뫼비우스 띠 모양, 상동지 수면
2. 학식(컨실리언스홀 2층 학생식당, 공개 자료만), 수업 시간표
3. 로봇, 자율주행 놀이: 셔틀을 자율주행 모드로, 로봇 배달 알바
4. 멀티플레이(시립대 RPG `net.js`, `server/`)와 허브 여권(passport.js)

## 상징물과 로딩 화면
- `mascot.js`: `SCHOOL.mascot`(kind, name, about, 색, cast)을 읽어 상징물을 낮은 폴리곤 도형으로 만들어 캠퍼스에 풀어 놓는다(캐릭터마다 InstancedMesh 하나). 다가가면 인사하고 처음 만날 때 경험치, 모두 만나면 보너스.
- `loading.js`: 학교 색(`SCHOOL.colors`), 이름, 상징물 3D 미리 보기, `content/facts.json` 상식과 꿀팁. API `window.KaistLoading`.
- 학교별 값은 `school.js` 끝의 `school-mascot` 블록. kind 목록은 mascot.js 머리말. 공식 마스코트가 없는 학교는 이름에 "(게임 창작)"을 붙인다.

## 생활 기능

| 파일 | 학교마다? | 내용 |
| --- | --- | --- |
| `campus-audio.js`, `campus-food.js`, `campus-critters.js`, `campus-daily.js`, `campus-photo.js`, `campus-lamps.js` | 같음 | 생활 기능. 파일 없는 Web Audio 소리(🔊), 식당 카드의 학식 버프(K.speedMul, 체력 회복, 하루 세 끼), 고양이와 비둘기(InstancedMesh, E로 쓰다듬기), 오늘의 도전 3개(🎯, K.clock.day마다), 사진(P, 사진첩 Shift+P, 📷), 큰길 가로등(InstancedMesh 2개, 밤에 발광). ui.js가 카드를 열 때 `K.emit("card", {B, res, row})`를 내서 카드에 단추를 단다. 저장 키는 `SCHOOL.id + ".food"` 처럼 학교별. 테스트 `tests/featurestest.js`, 다른 저장소에는 `gen/add_features.py` |
| `campus-talk.js`, `campus-encounters.js` | 같음 | 걷는 사람(K.combat.pedestrians)에게 E로 말 걸기, 가끔 심부름 부탁(K.errand: 목적지 빛기둥, 남은 거리와 시간). 돌발 사건(K.encounters.spawn: 잃어버린 지갑, 버스킹, 소나기)이 몇 분마다, 자동 테스트에서는 꺼짐. 걷는 사람이 붙을 건물은 school-routes.js가 `window.CampusPeople`로 정한다(학교 파일에 있으면 그것). 테스트 `tests/talktest.js` |
| `campus-travel.js` | 같음 | 캠퍼스 여권과 여행. 허브(yj-yu/univ-rpg)의 passport.js(localStorage `univ.passport.v1`, 같은 출처라 모든 게임이 공유)를 불러 쓰고, 못 불러오면 같은 형식의 대체판. 시작 때 stamp(SCHOOL.id), 학교 XP를 Passport.xp로. 🧭 창은 허브 games.json의 캠퍼스를 가나다 순으로 보여 주고 Passport.travel로 이동(멀티 방에 있으면 ?room=&autojoin=1). ?from=으로 오면 환영과 첫 방문 30 XP. 멀티 이름과 여권 이름을 서로 채운다. SCHOOL.id는 games.json id와 같아야 한다. 테스트 `tests/traveltest.js` |
| `campus-chat.js`, `server/chat.js` | 같음 | 쉬운 온라인과 전체 채팅. 시작 2.5초 뒤 이 학교 광장 방(plaza)에 여권 이름으로 자동 접속(localStorage `univ.online`=off면 안 함, 자동 테스트에서도 안 함). 같은 서버 `/ws?chat=1`(Cloudflare ChatHub DO 하나, 로컬은 index.js)로 모든 캠퍼스 한 채널, 최근 80개 기록, 200자, 1.5초에 한 번. 탭: 전체, 우리 학교, 우리 방. T 키, 💬. 테스트 `node tests/chattest.js`, `node --test server/chat.test.js` |

- `campus-clock.js`: 게임 시계(K.clock: hour, day, night, setTime)와 아침 저녁 하늘빛. 키 `SCHOOL.id + ".worldclock.v1"`. HUD에 시각과 빠르기 단추. 오늘의 도전, 가로등이 이 시계를 읽는다.

## 휴대폰 성능과 살아 있는 사람(2026-12-03)
- `campus-perf.js`: 휴대폰이나 `?gfx=low`면 도는 차를 220m 안에서만 그린다(`K.trafficRange`, vehicles.js `displayTraffic`가 읽음). 차와 사람 수는 줄이지 않는다. 멀티플레이(campus-session.js)가 번호로 맞추므로 모든 기기에서 같아야 한다. 걷는 사람은 InstancedMesh라 그리기 호출이 거의 늘지 않는다. 노는 동안 3초마다 rAF로 fps를 재서 목표(휴대폰 30, 그 밖 45)보다 낮으면 해상도, 그림자, 차 범위 순으로 한 단계씩 내리고 넉넉하면 되돌린다. `?perf=off` 끄기, `?perf=full` 휴대폰도 처음 범위 그대로, 자동 테스트에서는 런타임 조절을 쉰다(`?perf=auto`로 강제). `K.perf.calls()`로 그리기 호출 수.
- `campus-mind.js`: 관악 RPG `npc-mind.js`를 학교 공용으로 줄여 옮긴 것. 걷는 사람(번호와 SCHOOL.id로 이름, 말투, 취미, 고민 고정)이 호감 4단계, 기분, 기억, 대화 기록을 갖는다. 날마다 학교 건물 이름으로 소문 3개(+레벨 5 이상이면 플레이어 소문). 카드 단추: 요즘 어때요, 들은 소문, 직접 말하기, ⚙️ AI 대화 설정. campus-talk.js의 `K.emit("talk", {offer, person})`에 붙는다(부탁 카드는 그대로).
- Claude 대화는 선택: 플레이어가 자기 API 키를 넣는다(localStorage `campus.claudeKey`, 같은 github.io라 다른 학교 판과 공유, 관악판 `gwanak.claudeKey`도 읽음). SDK `vendor/anthropic-sdk.js`(관악판과 같은 번들)는 키가 있을 때 처음 말할 때만 받는다. 기본 모델 claude-opus-5-5, effort low, JSON 스키마 출력, Opus는 `fallbacks:"default"`. 키가 없거나 실패하면 미리 쓴 대답. 저장소 어디에도 키를 넣지 않는다.
- 테스트 `tests/mindtest.js`.

## 건물 이름 덧붙이기 (2026-12-03)
- OSM에 이름이 없는 건물은 카카오맵 건물 표기와 대조해 `tools/site.json`의 `overrides_osm`(OSM way id → {n, en, k, d})에 적었다. `tools/apply_names.py`가 campus.json에 바로 적용하고 build_campus.py도 끝에서 부른다(건물 순서는 그대로).
- 대조 방법: 카카오맵 JS 지도(map.kakao.com 페이지의 kakao.maps)에 campus.json 건물 중심을 번호로 찍고 지도 위 건물 이름과 맞춘다. 표기가 없거나 애매한 건물은 비워 둔다. 층수는 공개 지도에 없어 기본값 그대로다.

## 캠퍼스 랜드마크
- `campus-landmarks.js` + `SCHOOL.landmarks`: 정문, 시계탑, 석탑, 조형물 등 대표 랜드마크를 실제 OSM 자리에. 자세한 것은 `docs/LANDMARKS.md`.

## 2026-12-09 RIG-004 — 승차 관절 회전 누적 수정
- 기준 main `978bc4600f20fe7bf9a8bea5759708704a3bd0af`, 이전 QA 47769122749 및 Pages 47769122705 success. 금오공대 검증판 `fcd0d61b43913aacecd71ea7024758f1d50c2598`의 캐릭터/회귀 3개 파일 재사용: 실제 GLB 7200 checks, PC/mobile avatar/wardrobe 및 E/터치 승하차, server regression, Pages 성공(QA 48277633484, Pages 48277633507). 기존 DGIST avatar/browser 및 Three/loader/남녀 anims GLB/player/net blob이 donor 수정 전과 동일함을 확인. 후보 JS 3개 구문 통과. DGIST 전용 starter-entry, campus-tales, traffic 및 server 변경과 모든 기존 검사 보존. 신규 자체 CI/Pages, 실제 공개 화면, 실기기 FPS 및 실서버 다중 접속 미검증.
