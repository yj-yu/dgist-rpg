/* school.js: 이 저장소의 학교 설정. 학교마다 다른 것은 이 파일, content/*.json, tools/site.json, campus.json, campus-traffic.js 뿐이다.
   start, yaw 는 정문 나침반 조형물 안쪽에서 회전교차로 쪽을 본다. shuttle 은 campus-gta.js 가 읽는 교내 셔틀 노선(campus-traffic.js 고리 이름과 정류장). */
window.SCHOOL = {
 "id": "dgist",
 "short": [
  "DGIST",
  "DGIST"
 ],
 "full": [
  "대구경북과학기술원",
  "Daegu Gyeongbuk Institute of Science and Technology"
 ],
 "campus": [
  "현풍캠퍼스",
  "Hyeonpung campus"
 ],
 "start": [
  236,
  500
 ],
 "yaw": 2.817,
 "titles": [
  [
   1,
   "새내기",
   "Freshman"
  ],
  [
   3,
   "캠퍼스 산책러",
   "Campus Stroller"
  ],
  [
   5,
   "지도 장인",
   "Campus Cartographer"
  ],
  [
   8,
   "시간의 공원 벤치 단골",
   "Park of Time Regular"
  ],
  [
   12,
   "학술정보관 단골",
   "Library Regular"
  ],
  [
   16,
   "연구동 야행성",
   "Research Night Owl"
  ],
  [
   20,
   "로봇 시연 생존자",
   "Robot Demo Survivor"
  ],
  [
   25,
   "캠퍼스 안내자",
   "Campus Guide"
  ],
  [
   30,
   "DGIST 전설",
   "DGIST Legend"
  ]
 ],
 "quests": [
  {
   "id": "core",
   "t": [
    "컨실리언스홀과 학술정보관 들르기",
    "Visit Consilience Hall and the library"
   ],
   "rx": "컨실리언스홀|학술정보관",
   "goal": 2,
   "xp": 80
  },
  {
   "id": "lab",
   "t": [
    "연구동 네 곳 둘러보기",
    "Visit four research buildings"
   ],
   "rx": "연구",
   "goal": 4,
   "xp": 120
  },
  {
   "id": "club",
   "t": [
    "스포츠센터 들르기",
    "Drop by the Sports Complex"
   ],
   "kind": "club",
   "goal": 1,
   "xp": 50
  },
  {
   "id": "dorm",
   "t": [
    "생활관 세 곳 둘러보기",
    "Tour three dorm buildings"
   ],
   "kind": "dorm",
   "goal": 3,
   "xp": 80
  },
  {
   "id": "labs",
   "t": [
    "연구동 4곳 들여다보기",
    "Peek into 4 research buildings"
   ],
   "kind": "lab",
   "goal": 4,
   "xp": 120
  },
  {
   "id": "village",
   "t": [
    "비슬빌리지 다섯 동 돌기",
    "Walk past five Biseul Village buildings"
   ],
   "rx": "비슬빌리지",
   "goal": 5,
   "xp": 70
  },
  {
   "id": "startup",
   "t": [
    "산학협력관과 창업지원센터 들르기",
    "Visit the industry collaboration hall and the startup center"
   ],
   "rx": "산학협력관|창업지원센터",
   "goal": 2,
   "xp": 60
  }
 ],
 "testBuilding": "학술정보관",
 "shuttle": {
  "name": [
   "DGIST 셔틀",
   "DGIST campus shuttle"
  ],
  "loop": "east",
  "stops": [
   [
    "gate",
    "정문 회전교차로",
    "Main Gate Roundabout",
    null,
    [
     203,
    198
    ],
    3.5
   ],
   [
    "adm",
    "연구행정동",
    "Research Administration",
    "연구행정동",
    null,
    3.5
   ],
   [
    "robot",
    "로봇연구동(R4)",
    "Robotics Research (R4)",
    "R4",
    null,
    3.5
   ],
   [
    "energy",
    "에너지연구동(R3)",
    "Energy Research (R3)",
    "R3",
    null,
    3.5
   ],
   [
    "lib",
    "학술정보관",
    "Library",
    "E8",
    null,
    3.5
   ],
   [
    "back",
    "후문 주차장",
    "Back Gate Parking",
    null,
    [
     -60,
     140
    ],
    3.5
   ]
  ]
 }
};
document.documentElement.style.setProperty("--c1", "#003a70");
document.documentElement.style.setProperty("--c2", "#00a3a1");
/* school-mascot: 학교 색과 상징물(mascot.js, loading.js가 읽는다). 출처는 mascot.source */
Object.assign(window.SCHOOL, {
 "colors": {
  "main": "#004b8d",
  "accent": "#7fc8ff"
 },
 "mascot": {
  "kind": "blob",
  "hat": "none",
  "body": "#8a5a3a",
  "belly": "#f0dcc0",
  "snout": "#f0dcc0",
  "ears": "round",
  "tail": "#7a4e30",
  "name": [
   "달구",
   "Dalgu"
  ],
  "about": [
   "달구는 두 발로 걷는 디지스트의 수달 마스코트예요.",
   "Dalgu is DGIST's otter mascot that walks on two legs."
  ],
  "source": "https://dgistdna.com/813",
  "emoji": "🦦"
 }
});

/* school-landmarks: 대표 랜드마크(campus-landmarks.js가 읽는다). 자리는 OSM 노드와 길, 모양은 공개 자료 설명을 보고 단순화한 것 */
window.SCHOOL.landmarks = [
 {"id": "gate", "kind": "gate", "style": "parts", "at": [236, 500], "name": ["DGIST 정문", "DGIST Main Gate"], "plate": ["DGIST", "DGIST"], "about": ["아치 없이 열린 입구예요. 길가에 유리와 금속 틀로 된 가는 간판탑이 서 있고, 분리대에는 노란 차단기 부스가 있어요.", "An open entrance without an arch. A slim sign tower of glass and metal framing stands by the road, and yellow parking barriers sit in the median."], "w": 10, "parts": [{"t": "box", "s": [0.25, 10, 0.25], "p": [-10.2, 5, 0], "c": "#8e959b"}, {"t": "box", "s": [0.25, 10, 0.25], "p": [-8.4, 5, 0], "c": "#8e959b"}, {"t": "box", "s": [1.5, 9.2, 0.35], "p": [-9.3, 5.2, 0], "c": "#7fa7bd"}, {"t": "box", "s": [2.1, 0.3, 0.6], "p": [-9.3, 10.1, 0], "c": "#8e959b"}, {"t": "plate", "s": [6.5, 0.9], "p": [-9.3, 5.4, 0.2], "vert": true, "text": ["DGIST", "DGIST"], "bg": "#2d4a66", "fg": "#ffffff"}, {"t": "box", "s": [1.1, 2.3, 1.1], "p": [0, 1.15, 3], "c": "#ecebe6"}, {"t": "cyl", "s": [0.12, 0.12, 1.2, 6], "p": [0.9, 0.6, 3], "c": "#e3b21c"}, {"t": "box", "s": [4, 0.12, 0.12], "p": [2.6, 1.0, 3], "c": "#e3b21c"}]},
 {"id": "compass", "kind": "sculpture", "at": [193.2, 519.8], "name": ["나침반 조형물", "Compass Monument"], "about": ["정문 옆 나침반 조형물. 연구의 방향을 잡으라는 뜻이 담겼어요.", "The compass monument by the main gate, a reminder to find your research direction."], "style": "ring", "h": 6}
];
// 지역 메뉴(학식 버프 메뉴에 더해짐): [한국어, English, 아이콘, 속도 배수, 초]
window.SCHOOL.menu = [["납작만두", "Flat dumplings (Daegu style)", "🥟", 1.15, 120], ["찜갈비", "Spicy braised short ribs", "🍖", 1.15, 150]];
// school-facades: 건물 외벽 종류(campus-facades.js가 읽는다). 근거: 대학저널 캠퍼스 기사에 학술정보관을 통유리가 감싼다고 나오고, 2010년대 한꺼번에 지은 캠퍼스라 밝은 판재와 유리 위주로 둠 로드뷰(2026-12-04): 대학본부는 연회색 석재판 고층에 세로 창이 흩어져 있고 아래는 통유리 기단과 연두 유리 캐노피.
window.SCHOOL.facades = { mix: {stone:.45, glass:.35, ribbon:.15, brick:.05}, names: [["학술정보관", "glass"], ["연구행정동|산학협력관", "stone"], ["비슬빌리지|생활관", "dorm"]], tint: {stone:"#e8e8e6"} };
