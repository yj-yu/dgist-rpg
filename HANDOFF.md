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
