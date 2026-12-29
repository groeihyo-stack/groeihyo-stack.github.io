// 서핑 — 조사/01_서핑.md (2026-12-29 조사, 2차 보충판)에서 옮김. 새 조사 없음.
(function () {
  var D = function (a, b, c, d, e) {
    return { "12/29": a, "12/30": b, "12/31": c, "1/1": d, "1/2": e };
  };
  var WAVE = "파도 예보 기준(12/29 확인, 바뀔 수 있음). 기사키하마 예보(surf-life.blue): 12/29 오후 0.4~0.5m, 12/30 0.6~0.7m, 12/31 오전 0.6→1.4m(10시)·오후 1.9~2.7m, 1/1 1.0~1.2m(서풍 8~9m/s, 6도), 1/2 0.4~0.6m.";
  var WAVE_FAR = "파도 예보 기준(12/29 확인, 바뀔 수 있음). 이 포인트의 날짜별 예보는 조사에 없음(12/29만 확인).";

  var PLACES = [
    // ───────── 서핑 포인트 ─────────
    {
      id: "01-kisakihama", name: "기사키하마", ja: "木崎浜", en: "Kisakihama (Kizaki Beach)", cat: "surf", area: "aoshima",
      lat: 31.8289, lng: 131.4467, coordOk: false,
      why: "초보 강습도 많이 열리고 중급도 탈 수 있는 긴 모래 해변. 아오시마 쪽 거점 바로 옆이라 이번 여행의 중심 포인트.",
      story: "기요타케강 하구(북)에서 가에다강 하구(남)까지 약 2km 이어지는 모래 해변으로, 방파제·테트라포드가 없는 긴 비치브레이크다. 남쪽은 두껍고 부드러워 롱보드, 중앙~북쪽은 힘이 있어 숏보드가 많이 탄다. 2019년 9월 ISA 월드서핑게임이 열렸고, 2022년 4월 서핑센터가 문을 열었다. 한국 서퍼 후기는 겨울에도 0.4~0.9m 파도가 꾸준하다고 적었다.",
      price: "주차 무료(해변 길가 약 300대) / 샤워: 서핑센터 온수 200엔, 수돗물 샤워 무료",
      hours: "해변은 상시. 서핑센터는 24시간 표기(공식 확인 못 함)",
      days: D("short", "open", "short", "short", "open"),
      daysNote: WAVE + " 판정: 12/29는 아주 작고 일몰(17:18)까지 짧음, 12/30이 가장 좋은 날(오전 6~10시 바람 약함·사이드, 12시 이후 북동 온쇼어로 면이 흐트러짐), 12/31은 7~9시만 무난하고 10시 이후 커지며 오후는 초보 금지, 1/1은 바람 강하고 추워 중급 이상, 1/2은 작고 깨끗한 초보 날(새벽 -1도).",
      parking: "해변 길가 무료 주차 약 300대(길이 좁아 양보하며 이용)",
      stay: 120, reserve: "", phone: "",
      tip: "수준은 출처마다 다름: 위키(관광사이트 인용) 초보~상급, surf-life.blue 초·중급, なみある? 중~상급. 겨울 작은 날은 초보 강습이 많이 열리지만 커지면 현재가 강해져 중상급 조건. 한국어 후기는 겨울엔 센터 샤워기를 쓸 수 없었다고 함(관광사이트는 200엔) — 갈아입을 로브·판초를 챙길 것. 주변에 가게·숙박 없음.",
      conf: "secondary", pick: 3,
      src: [
        { t: "위키백과 木崎浜", u: "https://ja.wikipedia.org/wiki/木崎浜" },
        { t: "なみある? 포인트가이드", u: "https://media.namiaru.com/pointguide_kisakihama/" },
        { t: "surf-life.blue 木崎浜 예보", u: "https://www.surf-life.blue/surf/spots/宮崎県/497/" },
        { t: "みやざき観光ナビ", u: "https://www.kanko-miyazaki.jp/golf_surfing/1446" }
      ]
    },
    {
      id: "01-aoshima-surf", name: "아오시마 서핑 포인트", ja: "青島", en: "Aoshima", cat: "surf", area: "aoshima",
      lat: 31.8029, lng: 131.4684, coordOk: true,
      why: "해변 가운데 모래 구역은 초보 연습용, 바깥 리프는 숙련자용. 신사·도깨비 빨래판과 함께 볼 수 있음.",
      story: "일본 사이트의 평가는 '기사키하마가 숏보더 도장이라면 아오시마는 롱보더 성지'. 기사키보다 너울이 한 단계 작고 완만해 초보에게 가장 안심이라고 소개된다. 섬 바깥에는 일본에서 가장 긴 레프트 중 하나로 꼽히는 얕은 리프가 있다(영어 가이드).",
      price: "주차: 무료(약 60대, 아오시마역 앞 8:00~17:00) 또는 성수기 유료 약 500엔 / 샤워: 무료 야외 샤워, 나기사의 교번 온수 샤워 200엔",
      hours: "해변은 상시. 나기사의 교번 9:00~17:00, 수요일 휴무(해수욕 시즌 제외)",
      days: D("short", "open", "short", "short", "open"),
      daysNote: WAVE + " (기사키하마 예보를 그대로 적용, 아오시마 별도 예보는 조사에 없음.) 겨울엔 너울이 맞지 않아 기사키보다 파도 질이 떨어졌다는 한국 서퍼 후기가 있음. 나기사의 교번 연말연시 휴무는 미확인.",
      parking: "아오시마역 앞 무료 8:00~17:00. 섬 안은 차 불가",
      stay: 90, reserve: "", phone: "0985-65-1055",
      tip: "가운데 모래 구역에서만 연습하고 양 끝 '도깨비 빨래판' 바위 근처는 위험. 롱보더가 많으니 인사이드에서 라인을 막지 않기. 보드를 들고 걸을 때 관광객 주의. 천연기념물 도깨비 빨래판 보호. 겨울엔 namip('초보 최적')와 한국 후기('겨울엔 잘 안 탄다')가 엇갈리니 같은 날 기사키하마와 비교해서 고를 것.",
      conf: "secondary", pick: 3,
      src: [
        { t: "namip 아오시마", u: "https://namip.jp/articles/aoshima" },
        { t: "The Surf Atlas", u: "https://thesurfatlas.com/surfing-in-japan/surfing-in-miyazaki/" },
        { t: "나기사의 교번(미야자키시 관광)", u: "https://miyazaki-city.tourism.or.jp/feature/miyazaki-city.aoshima" },
        { t: "NTA 波乗りトリップ", u: "https://www.nta.co.jp/akafu/kyushu/miyazaki/surf-trip/" }
      ]
    },
    {
      id: "01-shirahama", name: "시라하마", ja: "白浜", en: "Shirahama", cat: "surf", area: "aoshima",
      lat: 31.7870, lng: 131.4798, coordOk: false,
      why: "리프 계열 포인트로 이름만 확인됨. 바닥·수준은 모르니 가게에서 먼저 물어볼 것.",
      story: "영어 가이드의 리프 포인트 목록에 이름만 나온다. 아오시마·시라하마 사이의 서핑숍이 보드를 직접 만들어 시라하마에서 작업한다는 인스타 글이 있다.",
      price: "미확인",
      hours: "해변은 상시",
      days: D("short", "unknown", "unknown", "unknown", "unknown"),
      daysNote: WAVE_FAR + " Surf-OK 예보 점수 12/29 '△55.3점'(수온 19.5도, 바람 3~7m/s).",
      parking: "", stay: 60, reserve: "", phone: "",
      tip: "바닥·주차·수준 미확인. 좌표는 버스정류장 점(OSM)이라 해변 정확 위치가 아님.",
      conf: "low", pick: 2,
      src: [
        { t: "Surf-OK 시라하마", u: "https://surf-ok.jp/surf-spot-miyazaki-shirahama/" },
        { t: "The Surf Atlas", u: "https://thesurfatlas.com/surfing-in-japan/surfing-in-miyazaki/" }
      ]
    },
    {
      id: "01-uchiumi", name: "우치우미", ja: "内海", en: "Uchiumi", cat: "surf", area: "nichinan",
      lat: 31.7423, lng: 131.4719, coordOk: false,
      why: "중급 이상용 레프트 리프. 사람이 적고 숙련자 중심.",
      story: "태풍 너울 때 살아나는 레프트 리프로, 켈리 슬레이터와 WSL 서퍼들이 태풍 때 탔다는 이야기가 있다(영어 가이드).",
      price: "주차 있음(요금 미확인), 화장실·샤워 없음",
      hours: "해변은 상시",
      days: D("short", "unknown", "unknown", "unknown", "unknown"),
      daysNote: WAVE_FAR + " 12/29 예측 파고 0.4~0.5m.",
      parking: "주차 있음(요금·대수 미확인)", stay: 90, reserve: "", phone: "",
      tip: "중급 이상 필요. 거점에서 직선 약 8km, 차 15~20분. 화장실·샤워가 없음. 좌표는 지명 중심(GSI)이라 정확한 포인트가 아님.",
      conf: "secondary", pick: 1,
      src: [
        { t: "surforest 우치우미", u: "https://surforest.net/japan/miyazaki/uchiumi/" },
        { t: "The Surf Atlas", u: "https://thesurfatlas.com/surfing-in-japan/surfing-in-miyazaki/" },
        { t: "surf-life.blue 미야자키현", u: "https://www.surf-life.blue/surf/spots/宮崎県/" }
      ]
    },
    {
      id: "01-ibii", name: "이비이", ja: "伊比井", en: "Ibii", cat: "surf", area: "nichinan",
      lat: 31.7274, lng: 131.4267, coordOk: false,
      why: "잔파도가 오는 작은 모래 해변. 초보용이라는 정도만 확인됨.",
      story: "영어 가이드에 기사키·아오시마·우치우미와 함께 소개되는 포인트.",
      price: "미확인",
      hours: "해변은 상시",
      days: D("unknown", "unknown", "unknown", "unknown", "unknown"),
      daysNote: WAVE_FAR,
      parking: "", stay: 60, reserve: "", phone: "",
      tip: "주차·샤워는 미확인. 거점에서 직선 약 9.7km, 차 약 20분. 좌표는 GSI 지명 중심.",
      conf: "low", pick: 1,
      src: [
        { t: "The Surf Atlas", u: "https://thesurfatlas.com/surfing-in-japan/surfing-in-miyazaki/" }
      ]
    },
    {
      id: "01-okuragahama", name: "오쿠라가하마", ja: "お倉ヶ浜", en: "Okuragahama", cat: "surf", area: "north",
      lat: 32.3970, lng: 131.6294, coordOk: false,
      why: "휴가시의 대표 포인트. 거점에서 편도 약 1시간 이상이라 이번 일정에는 먼 곳.",
      story: "2017년 ISA 월드 주니어 서핑 챔피언십이 열린 곳. 휴가시는 서핑 이주 사업으로도 알려져 있다.",
      price: "주차 약 300대 무료 / 비치클럽에 코인락커·온수 샤워, 화장실 무료",
      hours: "해변은 상시",
      days: D("unknown", "unknown", "unknown", "unknown", "unknown"),
      daysNote: WAVE_FAR,
      parking: "약 300대 무료. 도로 주차는 절대 금지", stay: 120, reserve: "", phone: "",
      tip: "모래 해변, 수준은 초보~상급. 남쪽(오른쪽 안쪽) 평암항 방파제 쪽은 작아 롱보더·초보용, 중앙으로 갈수록 1~2사이즈 커짐. 7/22~8/27은 수영 구역 규제. 공항에서 국도 10호로 약 1시간 10분(거점에서는 약 1시간 10분대). 좌표는 국도10 신호점(OSM).",
      conf: "secondary", pick: 1,
      src: [
        { t: "なみある? 오쿠라가하마", u: "https://media.namiaru.com/pointguide_okuragahama/" },
        { t: "위키백과 木崎浜(대회 연표)", u: "https://ja.wikipedia.org/wiki/木崎浜" }
      ]
    },
    {
      id: "01-kanegahama", name: "가네가하마", ja: "金ヶ浜", en: "Kanegahama", cat: "surf", area: "north",
      lat: 32.3777, lng: 131.6040, coordOk: false,
      why: "오쿠라가하마 바로 남쪽 포인트. 방문자는 남쪽 비치를 쓰는 곳.",
      story: "'STAIRS OF THE SEA'라 불리는 주차장이 있는 해변.",
      price: "주차 무료 / 샤워 무료·유료 있음, 화장실 있음",
      hours: "해변은 상시",
      days: D("unknown", "unknown", "unknown", "unknown", "unknown"),
      daysNote: WAVE_FAR,
      parking: "무료 주차장. 국도 10호 옆 패밀리마트 가까움", stay: 120, reserve: "", phone: "",
      tip: "모래 해변, 남쪽 안쪽에 바위. 좋은 날 북쪽 비치는 로컬 중심이라 방문자는 남쪽 비치에서 빈 피크를 찾기. 거점에서 편도 약 1시간 이상. 좌표는 지명 중심(GSI).",
      conf: "secondary", pick: 1,
      src: [
        { t: "なみある? 가네가하마", u: "https://media.namiaru.com/pointguide_kanegahama/" }
      ]
    },
    {
      id: "01-isegahama", name: "이세가하마", ja: "伊勢ヶ浜", en: "Isegahama", cat: "surf", area: "north",
      lat: 32.4134, lng: 131.6488, coordOk: false,
      why: "휴가시 쪽 포인트 이름. 바닥·수준·시설은 모두 미확인.",
      story: "",
      price: "미확인",
      hours: "해변은 상시",
      days: D("unknown", "unknown", "unknown", "unknown", "unknown"),
      daysNote: WAVE_FAR,
      parking: "", stay: 0, reserve: "", phone: "",
      tip: "거점에서 직선 약 70km. 정보가 거의 없음.",
      conf: "low", pick: 1,
      src: [
        { t: "OpenStreetMap 지명 점", u: "https://nominatim.openstreetmap.org" }
      ]
    },
    {
      id: "01-ikuragahama", name: "이쿠라가하마", ja: "伊倉浜", en: "Ikuragahama", cat: "surf", area: "north",
      lat: 32.1928, lng: 131.5544, coordOk: false,
      why: "약 9km 이어지는 모래 해안. 서핑센터가 있어 초보~상급이 모두 탄다고 소개됨.",
      story: "",
      price: "주차 무료 약 50대 / 서핑센터에 샤워·락커·화장실",
      hours: "해변은 상시",
      days: D("unknown", "unknown", "unknown", "unknown", "unknown"),
      daysNote: WAVE_FAR,
      parking: "무료 약 50대", stay: 120, reserve: "", phone: "",
      tip: "가와미나미 쪽. 거점에서 직선 약 43km. 좌표는 이쿠라하마 자연공원 점(OSM).",
      conf: "secondary", pick: 1,
      src: [
        { t: "OpenStreetMap 지명 점", u: "https://nominatim.openstreetmap.org" },
        { t: "ii-nami.com 라이브캠", u: "https://www.ii-nami.com" }
      ]
    },
    {
      id: "01-koigaura", name: "고이가우라", ja: "恋ヶ浦", en: "Koigaura", cat: "surf", area: "nichinan",
      lat: 31.4036, lng: 131.3302, coordOk: false,
      why: "너울에 매우 민감한 최남단 포인트. 이번 일정에서는 하루짜리 원정 수준.",
      story: "'미야자키 시내가 플랫이어도 고이가우라엔 파도가 있다'는 말이 있을 만큼 너울에 민감하다. 로컬 서퍼가 해변 청소로 해변을 유지한다.",
      price: "주차 무료 약 50대 / 화장실·샤워 있음",
      hours: "해변은 상시",
      days: D("unknown", "unknown", "unknown", "unknown", "unknown"),
      daysNote: WAVE_FAR,
      parking: "무료 약 50대", stay: 180, reserve: "", phone: "",
      tip: "구시마시 최남단, 도이미사키 앞 만. 가슴을 넘으면 강한 현재(이안류)라 초보는 작은 날만. 식당·편의점 없음 — 먹을 것을 사 갈 것. 야생 원숭이가 차 안 음식을 훔치니 창문을 열지 말 것. 피크 독점·쓰레기 금지. 공항에서 차 약 1시간 30분~2시간. 좌표는 지명 중심(GSI).",
      conf: "secondary", pick: 1,
      src: [
        { t: "namip 고이가우라", u: "https://namip.jp/articles/koigaura" }
      ]
    },

    // ───────── 서핑센터 ─────────
    {
      id: "01-kisakihama-center", name: "기사키하마 서핑센터", ja: "木崎浜サーフィンセンター", en: "Kisakihama Surfing Center", cat: "place", area: "aoshima",
      lat: 31.8270, lng: 131.4526, coordOk: true,
      why: "기사키하마 바로 앞 시설. 온수 샤워와 화장실을 쓸 수 있는 곳.",
      story: "2022년 4월 개관. 항공사 소라시도에어가 네이밍라이츠(이름 사용권)를 후원했다(2022년 3월 보도자료).",
      price: "온수 샤워 200엔 (수돗물 샤워는 무료)",
      hours: "24시간 표기 (공식 확인 못 함)",
      days: D("unknown", "unknown", "unknown", "unknown", "unknown"),
      daysNote: "연말연시 휴무는 공식 페이지에서 못 찾음. 센터 운영시간·락커 요금도 미확인.",
      parking: "해변 길가 무료 주차 약 300대", stay: 30, reserve: "", phone: "",
      tip: "한국어 후기(2026-01)는 겨울이라 센터 샤워기가 사용 불가였다고 적음, 관광사이트는 온수 200엔. 출처에 따라 다르니 현장 확인.",
      conf: "secondary", pick: 2,
      src: [
        { t: "みやざき観光ナビ", u: "https://www.kanko-miyazaki.jp/golf_surfing/1446" },
        { t: "宮崎県サーフィン連盟 공지", u: "https://miyazaki-surfing-npo.jp/?p=797" },
        { t: "소라시도에어 보도자료(PDF)", u: "https://www.solaseedair.jp/corporate/pdf/press220328.pdf" }
      ]
    },

    // ───────── 대여·강습 가게 ─────────
    {
      id: "01-killersurf", name: "킬러서프 미야자키", ja: "キラーサーフ宮崎", en: "Killer Surf Miyazaki", cat: "surfshop", area: "aoshima",
      lat: 31.8155, lng: 131.4505, coordOk: true,
      why: "12/29~1/3 쉬지 않고 영업한다고 공식 공지한 곳. 거점에서 도보 5분이라 첫날 늦은 오후 대여에도 맞음.",
      story: "프로 서퍼가 이끄는 곳으로, 2025년 약 1,400명이 체험에 참가했다. 공식 문구는 '초보자도 10분 안에 파도를 타고, 못 타면 전액 환불'.",
      price: "강습(평소/연말연시 1.2배): 그룹 90분 5,940엔→약 7,128엔, 그룹 120분 6,930엔→약 8,316엔, 개인 120분 17,600엔→약 21,120엔(대여 무료). 대여 4시간 보드 3,500엔→4,200엔, 웻슈트 4시간 1,000엔·1일 2,000엔. 가이드 4시간 28,000엔→33,600엔",
      hours: "평소 평일 10:00~18:00, 토일 9:00~18:00 (연말연시 날짜별 시간은 공지에 없음)",
      days: D("open", "open", "open", "open", "open"),
      daysNote: "공식 공지(2026-12-08): 12/29(화)~1/3(일) 쉬지 않고 영업, 기간 중 렌탈·강습·가이드 기본요금 1.2배(옵션 요금은 그대로). 날짜별 영업시간·강습 시작 시각은 미확인. (작년 공지는 12/29~1/2 휴업이었음.)",
      parking: "무료", stay: 150,
      reserve: "사이트의 예약·문의 폼 또는 전화. 취소는 수업일 3일 전 13시까지, 이후 1인 6,000엔(당일 예약은 해당될 수 있으니 전화 확인)",
      phone: "090-1366-1365",
      tip: "새벽·저녁에도 대여 가능 표기. 영어 대응은 공식 페이지에 표기 없음(미확인). 우천은 진행, 천둥·태풍은 중지. 대상 9~65세. 연말 환산가는 '1.2배' 문구를 적용한 값이라 반올림 차이가 있을 수 있음.",
      conf: "official", pick: 3,
      src: [
        { t: "공식 사이트", u: "https://www.miyazaki-killersurfjapan.com/" },
        { t: "연말연시 영업 공지", u: "https://www.miyazaki-killersurfjapan.com/2026/12/08/%e5%b9%b4%e6%9c%ab%e5%b9%b4%e5%a7%8b%e3%82%82%e4%bc%91%e3%81%be%e3%81%9a%e5%96%b6%e6%a5%ad%ef%bc%8112-29%e3%80%9c1-3%e3%81%ae%e6%ad%a3%e6%9c%88%e6%96%99%e9%87%91%e3%81%ae%e3%81%94%e6%a1%88%e5%86%85/" },
        { t: "강습 안내", u: "https://www.miyazaki-killersurfjapan.com/school/" },
        { t: "대여 안내", u: "https://www.miyazaki-killersurfjapan.com/rental/" }
      ]
    },
    {
      id: "01-highsurf", name: "하이서프", ja: "ハイサーフ", en: "HIGH SURF", cat: "surfshop", area: "aoshima",
      lat: 31.8148, lng: 131.4536, coordOk: true,
      why: "가게에서 해변까지 도보 3분. 영어 예약 폼이 있고 위험한 날은 무료 취소·변경이 됨. 단 12/31(목)은 정기 휴일.",
      story: "오사카에서 이주한 대표가 2003년에 연 가게로, 일본서핑연맹(NSA) A급 저지이자 보육사 자격을 가졌다. 이주 시점은 공식 사이트가 '20년 전'과 '35년 전'으로 다르게 적었다. 가게 앞 작은 강을 패들로 건너 바다로 가는 모험감이 특징이고, 보드를 직접 만든다.",
      price: "초보 강습 6,600엔(2시간, 보드·웻슈트·시설 포함, 정원 6명, 임의 보험 500엔 별도) / 대여: 보드 1일 3,850엔, 웻슈트 1일 2,750엔, 세트 5,500엔, SUP 3시간 5,500엔 / 가이드 1명 15,000엔, 2명 28,000엔. 연말 할증 공지는 못 찾음",
      hours: "9:00~18:00 / 목요일 정기휴일 (수요일은 숍 스태프가 대응). 아소비는 '13:00~20:00·부정기 휴일'로 다르게 적음",
      days: D("open", "short", "closed", "unknown", "unknown"),
      daysNote: "공식 정기휴일(목) 기준 판정. 12/29(화) 영업, 12/30(수)은 스태프 대응이라 강습 가능 여부 전화 확인, 12/31(목) 정기 휴일. 1/1·1/2는 연말 공지를 못 찾아 미확인.",
      parking: "무료 20대", stay: 150,
      reserve: "웹 폼(수수료 없음, 현지 결제) 또는 전화. 강습 시작 9:00 / 14:30(청도 비치에서도 진행). 아소비 예약 마감은 당일 6:00",
      phone: "0985-75-0473",
      tip: "가게가 비어 있을 때는 대표 휴대전화 090-9475-9929가 더 잘 연결됨. 온수 샤워·탈의실·보드 락커 있음. 영어 페이지·영어 예약 폼 있음(한국어는 미확인). 강습가는 공식 6,600엔, 아소비 6,500엔(보험 100엔 별도)으로 출처에 따라 다름. 태풍·위험한 파도 날은 무료 취소·변경.",
      conf: "official", pick: 3,
      src: [
        { t: "공식 가게 안내", u: "https://www.highsurf-miyazaki.com/shopinfo/" },
        { t: "공식 강습", u: "https://www.highsurf-miyazaki.com/surfingschool/" },
        { t: "공식 FAQ", u: "https://www.highsurf-miyazaki.com/faq/" },
        { t: "영어 페이지", u: "https://www.highsurf-miyazaki.com/en/" }
      ]
    },
    {
      id: "01-surfcity", name: "SURF CITY 미야자키", ja: "サーフシティ宮崎", en: "SURF CITY Miyazaki", cat: "surfshop", area: "aoshima",
      lat: 31.8031, lng: 131.4665, coordOk: true,
      why: "해변까지 도보 약 17초. 샤워·락커·파우더룸이 갖춰져 있고 영어 요금 페이지가 있음.",
      story: "",
      price: "체험 강습 6,600엔~(보드·리쉬·웻슈트·락커·샤워·카페 음료 포함, 약 1.5시간) / 대여: 소프트보드 2시간 3,300엔, 서프텍 보드 1일 4,400엔, 웻슈트 2시간 2,200엔·1일 3,300엔(보드 대여에 샤워·락커 포함). 연말 할증 공지는 못 찾음",
      hours: "화~금 9:00~22:00, 토·일·공휴일 7:00~18:00 / 월요일 휴관(월요일이 공휴일이면 화요일 휴관)",
      days: D("open", "open", "open", "open", "open"),
      daysNote: "공식 영업시간 규칙 기준 판정(월요일만 휴관). 연말연시 별도 공지는 못 찾음 — 확정 아님.",
      parking: "", stay: 120,
      reserve: "아소비 등에서 예약, 시작 9:00/13:30/15:00, 당일 12시까지 접수",
      phone: "050-3571-3238",
      tip: "강습 영어 대응은 미확인(요금 페이지 영어판은 있음). 인스타 @surfcity_miyazaki",
      conf: "official", pick: 2,
      src: [
        { t: "공식 사이트", u: "http://surfcity-miyazaki.jp/" },
        { t: "공식 대여(영어)", u: "https://surfcity-miyazaki.jp/rentalen" },
        { t: "아소비 체험", u: "https://www.asoview.com/item/activity/pln3000019417/" }
      ]
    },
    {
      id: "01-blast", name: "블래스트 서프 월드", ja: "ブラストサーフワールド", en: "BLAST SURF WORLD", cat: "surfshop", area: "aoshima",
      lat: 31.8344, lng: 131.4447, coordOk: true,
      why: "기사키하마 가까이에 있는 가게. 스쿨과 중상급 가이드, 대여를 함.",
      story: "",
      price: "스쿨 8,640엔(9:00 집합, 1~2시간) / 가이드 12,960엔(중상급) / 대여: 숏·펀보드 반일 3,240엔·종일 4,320엔, 롱보드 반일 4,320엔·종일 5,400엔, 웻슈트 반일 2,160엔·종일 3,240엔 (라쿠텐 트래블 표기, 시점 미확인)",
      hours: "12:00~17:00 / 월요일 정기휴일 (아소비 가게 정보)",
      days: D("open", "open", "open", "open", "open"),
      daysNote: "정기휴일(월요일)만 확인. 이번 일정 날짜는 월요일(12/28, 1/4)과 겹치지 않음. 연말연시 별도 공지는 미확인.",
      parking: "", stay: 120, reserve: "", phone: "",
      tip: "영어·한국어 대응과 인스타는 미확인.",
      conf: "secondary", pick: 2,
      src: [
        { t: "아소비 가게 정보", u: "https://www.asoview.com/base/154599/" },
        { t: "라쿠텐 트래블 체험", u: "https://experiences.travel.rakuten.com/experiences/48585" }
      ]
    },
    {
      id: "01-gakky", name: "가키 서프 숍", ja: "ガッキーサーフショップ", en: "Gakky Surf Shop", cat: "surfshop", area: "city",
      lat: 31.8641, lng: 131.4326, coordOk: true,
      why: "공항 송영 무료인 체험 강습. 매일 아침 6시 현장 파도 상태를 블로그에 올림.",
      story: "",
      price: "체험 강습 5,500엔~(웻슈트·보드 포함, 2시간, 8·9·10시 시작, 공항 송영 무료, 6세~). 연말 할증 공지는 못 찾음",
      hours: "아소비: 연중무휴, 평일 12:00~19:30 / 토일 11:00~19:00. 공식 블로그: 겨울 평일 12~18시, 토일·공휴일 12~17시 (출처 간 차이)",
      days: D("unknown", "unknown", "unknown", "unknown", "unknown"),
      daysNote: "아소비 가게 정보에 '연중무휴' 표기만 있고 연말연시 별도 공지는 못 찾음 — 미확인. 영업시간은 출처끼리 달라 전화 확인.",
      parking: "6대", stay: 120,
      reserve: "아소비 예약, 전날 19시까지",
      phone: "090-6892-4317",
      tip: "다른 번호 0985-71-0214. 영어 대응은 미확인. 블로그에 12/29 아침 '무릎~허벅지, 연말연시에 사이즈 업, 서풍 미약'이라 올림.",
      conf: "secondary", pick: 1,
      src: [
        { t: "공식 블로그", u: "https://gakkysurfshop.blogspot.com/" },
        { t: "아소비 가게 정보", u: "https://www.asoview.com/base/1182/" },
        { t: "아소비 체험", u: "https://www.asoview.com/item/activity/pln3000004692/" }
      ]
    },
    {
      id: "01-smile", name: "스마일 서프 미야자키", ja: "スマイルサーフ宮崎", en: "Smile Surf Miyazaki", cat: "surfshop", area: "city",
      lat: 31.8814, lng: 131.4409, coordOk: true,
      why: "공항 가까운 곳의 체험 강습(보드·웻슈트 무료 대여). 사이트 이름은 Segreta Surf Miyazaki.",
      story: "",
      price: "체험 강습은 10:00/13:00/16:00 시작, 가격은 조사일 기준 '예약 기간 밖'으로 표시되어 미확인",
      hours: "아소비: 연중무휴, 평일 10~18시·토일공휴 10~19시",
      days: D("unknown", "unknown", "unknown", "unknown", "unknown"),
      daysNote: "아소비 가게 정보에 '연중무휴' 표기만 있고 연말연시 공지는 못 찾음 — 미확인.",
      parking: "", stay: 120,
      reserve: "전날 17시 마감, 1~6명, 10~65세. 공식 LINE https://lin.ee/Q05L0Im",
      phone: "090-6397-8898",
      tip: "영어·한국어 대응은 미확인.",
      conf: "secondary", pick: 1,
      src: [
        { t: "아소비 가게 정보", u: "https://www.asoview.com/base/160230/" },
        { t: "아소비 체험", u: "https://www.asoview.com/item/activity/pln3000039945/" },
        { t: "공식 사이트", u: "https://www.segretasurf-miyazaki.com/" }
      ]
    },
    {
      id: "01-murasaki-aoshima", name: "무라사키 스포츠 미야자키 아오시마점", ja: "ムラサキスポーツ 宮崎青島店", en: "Murasaki Sports Aoshima", cat: "surfshop", area: "aoshima",
      lat: 31.8061, lng: 131.4620, coordOk: true,
      why: "ANA 홀리데이인 리조트 1층의 대여 전용 접수점. 투숙객이 보드를 빌려 바로 앞 바다에서 탈 수 있다는 후기가 있음.",
      story: "",
      price: "렌탈 단품 가격 미확인(서프보드 1개월 구독 대여 접수점)",
      hours: "9:30~18:00 (7·8월은 19시까지)",
      days: D("unknown", "unknown", "unknown", "unknown", "unknown"),
      daysNote: "연말연시 영업 미확인.",
      parking: "", stay: 30, reserve: "", phone: "",
      tip: "대여 전용이라 강습은 없음. 주소 青島1丁目16-1.",
      conf: "low", pick: 1,
      src: [
        { t: "NTA 波乗りトリップ", u: "https://www.nta.co.jp/akafu/kyushu/miyazaki/surf-trip/" },
        { t: "한국 서퍼 후기", u: "https://m.blog.naver.com/12jyp24/224171327531" }
      ]
    },
    {
      id: "01-seeu", name: "See u", ja: "See u(青島)", en: "See u", cat: "surfshop", area: "aoshima",
      lat: 31.8052, lng: 131.4613, coordOk: true,
      why: "아오시마역 근처 체험 강습. 부모·자녀 코스가 있다고 표기됨.",
      story: "",
      price: "5,500엔~(부모·자녀)",
      hours: "9:00~19:00 / 불규칙 휴일",
      days: D("unknown", "unknown", "unknown", "unknown", "unknown"),
      daysNote: "불규칙 휴일이라 날짜별 확인 못 함.",
      parking: "", stay: 90, reserve: "", phone: "",
      tip: "주소 青島1丁目4-10. 세부 내용은 조사에 없음.",
      conf: "low", pick: 1,
      src: [{ t: "아소비 가게 정보", u: "https://www.asoview.com/base/151946/" }]
    },
    {
      id: "01-himawari", name: "미야자키 서프 가이드 HIMAWARI", ja: "宮崎サーフガイドHIMAWARI", en: "Miyazaki Surf Guide HIMAWARI", cat: "surfshop", area: "aoshima",
      lat: 31.8034, lng: 131.4595, coordOk: true,
      why: "아오시마 쪽 가이드 서비스. 8시경 시작이라고 표기됨.",
      story: "",
      price: "미확인",
      hours: "8시경 시작 / 불규칙 휴일",
      days: D("unknown", "unknown", "unknown", "unknown", "unknown"),
      daysNote: "불규칙 휴일이라 날짜별 확인 못 함.",
      parking: "", stay: 90, reserve: "", phone: "",
      tip: "주소 青島西1丁目10-1. 세부 내용은 조사에 없음.",
      conf: "low", pick: 1,
      src: [{ t: "아소비 가게 정보", u: "https://www.asoview.com/base/158780/" }]
    },

    // ───────── 서핑 뒤 온천·목욕 ─────────
    {
      id: "01-fishermans-spa", name: "아오시마 피셔맨즈 비치사이드 호스텔&스파", ja: "青島フィッシャーマンズ ビーチサイドホステル&スパ", en: "Aoshima Fisherman's Beachside Hostel & Spa", cat: "onsen", area: "aoshima",
      lat: 31.7997, lng: 131.4670, coordOk: false,
      why: "서퍼 대상 입욕. 아침 6시부터 열어 서핑 직후 몸을 데우기 좋음. 작은 노천탕이 있음.",
      story: "",
      price: "700엔~",
      hours: "6:00~22:00",
      days: D("unknown", "unknown", "unknown", "unknown", "unknown"),
      daysNote: "연말연시 영업은 모두 미확인.",
      parking: "", stay: 45, reserve: "", phone: "",
      tip: "아오시마역에서 약 200m. 좌표는 동네 수준.",
      conf: "secondary", pick: 2,
      src: [
        { t: "니프티 온천 아오시마", u: "https://onsen.nifty.com/miyazaki/st-aoshima/" },
        { t: "aumo", u: "https://aumo.jp/articles/28456" }
      ]
    },
    {
      id: "01-ana-onsen", name: "ANA 홀리데이인 리조트 미야자키 온천", ja: "ANAホリデイ・イン リゾート宮崎", en: "ANA Holiday Inn Resort Miyazaki", cat: "onsen", area: "aoshima",
      lat: 31.8061, lng: 131.4620, coordOk: false,
      why: "바다 노천탕이 있고 서퍼·당일 손님이 많음.",
      story: "",
      price: "1,100엔~",
      hours: "11:00~22:00",
      days: D("unknown", "unknown", "unknown", "unknown", "unknown"),
      daysNote: "연말연시 영업은 미확인.",
      parking: "", stay: 60, reserve: "", phone: "",
      tip: "좌표는 같은 리조트 주소(青島1丁目16-1)의 값을 빌려 씀. 아오시마역에서 약 900m.",
      conf: "secondary", pick: 1,
      src: [
        { t: "니프티 온천 아오시마", u: "https://onsen.nifty.com/miyazaki/st-aoshima/" },
        { t: "aumo", u: "https://aumo.jp/articles/28456" }
      ]
    },

    // ───────── 서퍼 식당·카페 ─────────
    {
      id: "01-coastlife", name: "COAST LIFE 카페&오이스터바", ja: "コーストライフ", en: "COAST LIFE", cat: "food", area: "aoshima",
      lat: 31.8148, lng: 131.4536, coordOk: false,
      why: "하이서프 바로 옆 병설 카페&오이스터바. 서퍼를 보며 먹는 환경이라는 후기.",
      story: "타베로그는 굴·소고기·휴가 닭 요리와 일몰 테라스를 소개하고, 리뷰에는 '서퍼를 보며 먹는 환경'이라는 말이 있다.",
      price: "2,000~2,999엔대(타베로그 '青島' 항목)",
      hours: "미확인",
      days: D("unknown", "unknown", "unknown", "unknown", "unknown"),
      daysNote: "영업일 미확인.",
      parking: "", stay: 60, reserve: "", phone: "",
      tip: "하이서프 FAQ의 병설 카페와 타베로그 항목이 같은 가게인지는 이름 일치로만 판단. 좌표는 동네 수준.",
      conf: "low", pick: 2,
      src: [
        { t: "하이서프 FAQ", u: "https://www.highsurf-miyazaki.com/faq/" },
        { t: "타베로그 아오시마 모음", u: "https://tabelog.com/matome/26971/" }
      ]
    }
  ];

  var NOTES = [
    {
      id: "01-where", group: "surf", title: "어디서 탈까 — 포인트 비교",
      html: `<p>아오시마 쪽 거점에서 가까운 곳은 <b>기사키하마</b>와 <b>아오시마</b>, 그리고 거점 앞 <b>가에다 하구</b>입니다. 나머지는 차로 15분~1시간 이상 걸립니다. 거리는 거점에서의 직선거리, 차 시간은 직선거리 x1.3 길 기준 어림(출처 없는 추정)입니다.</p>
<table>
<tr><th>포인트</th><th>바닥·특징</th><th>수준</th><th>거점에서</th><th>주차·샤워</th></tr>
<tr><td>가에다 하구(加江田河口)</td><td>모래(강어귀 모래톱), 롱보드 비율 높음</td><td>중~상급 표기, 작은 날은 초보도 가능</td><td>도보 가능</td><td>무료 주차, 샤워 없음(기사키하마 화장실까지 걸어감)</td></tr>
<tr><td>기사키하마</td><td>모래, 긴 비치, 피크 여러 개</td><td>초보~상급(출처마다 다름)</td><td>약 1.8~2.0km, 차 5~8분</td><td>무료 약 300대, 센터 온수 200엔</td></tr>
<tr><td>아오시마</td><td>모래+양 끝 바위, 바깥 왼쪽 리프</td><td>초보(가운데 모래)~숙련(바깥 리프)</td><td>약 2.2km, 차 5~8분</td><td>무료 약 60대(성수기 유료 약 500엔), 샤워 무료·유료</td></tr>
<tr><td>시라하마</td><td>리프 계열(상세 미확인)</td><td>미확인</td><td>약 3.2~4km, 차 8~10분</td><td>미확인</td></tr>
<tr><td>우치우미</td><td>리프, 왼쪽 파도</td><td>중급 이상</td><td>약 8km, 차 15~20분</td><td>주차 있음, 화장실·샤워 없음</td></tr>
<tr><td>이비이</td><td>작은 모래 해변, 잔파도</td><td>초보</td><td>약 9.7km, 차 약 20분</td><td>미확인</td></tr>
<tr><td>고이가우라</td><td>모래, 힘 있는 파도</td><td>초보는 작은 날만</td><td>약 47km, 차 1시간 30분~2시간</td><td>무료 약 50대, 화장실·샤워</td></tr>
<tr><td>오쿠라가하마·가네가하마(휴가)</td><td>모래</td><td>초보~상급</td><td>약 65~70km, 차 약 1시간 10분대</td><td>무료 주차, 샤워 있음</td></tr>
</table>
<p><b>가에다 하구</b>: 강에서 모래가 밀려 나가 모래톱이 생기는 하구 파도입니다. 중간 크기에서는 두껍고 느리게 이어지는 어깨 파도라 롱보드 비율이 높고, 커지면 힘이 생겨 숏보드도 탑니다. 큰 날은 강한 흐름을 조심합니다. 겨울에는 서풍으로 너울이 눌려 작아지는 경우가 많습니다. 하이서프는 '가게 앞이 서핑 포인트, 작은 강을 건너면 바로 바다'라고 소개합니다. 이 포인트는 좌표가 조사에 없어 지도 목록에는 넣지 않았습니다.</p>
<p><b>기사키하마 vs 아오시마</b>: 일본 사이트는 기사키하마를 숏보더 도장, 아오시마를 롱보더 성지로 봅니다. 한국 서퍼 후기(2026-02)는 겨울에 아오시마 너울이 잘 맞지 않아 기사키하마보다 파도 질이 떨어졌다고 적었습니다. 두 곳은 가까우니 그날 파도를 보고 정하세요.</p>
<h4>수준별 추천 (이번 일정 기준, 조사 작성자 판단)</h4>
<ul>
<li><b>초보</b>: 12/30 오전, 가에다 하구·기사키하마 남쪽(롱보드 쪽)에서 강습. 12/29 오후는 거점 앞 해변에서 렌탈로 짧게. 아오시마는 기사키와 비교해서 선택.</li>
<li><b>중급</b>: 12/30 오전 기사키하마 중앙~북쪽, 12/31 이른 아침. 1/1은 1m 안팎에 서풍 오프쇼어가 강하고 춥습니다.</li>
<li><b>큰 파도(12/31 오후 2.5m 이상)</b>: 초보 금지. 강습숍 모두 '안전 우선, 위험하면 중지'를 말합니다.</li>
</ul>
<p>출처: <a href="https://ja.wikipedia.org/wiki/木崎浜" target="_blank">위키백과 木崎浜</a>, <a href="https://namip.jp/articles/aoshima" target="_blank">namip 아오시마</a>, <a href="https://media.namiaru.com/pointguide_kaedakako/" target="_blank">なみある? 가에다 하구</a>, <a href="https://m.blog.naver.com/12jyp24/224171327531" target="_blank">한국 서퍼 후기</a></p>`
    },
    {
      id: "01-forecast", group: "surf", title: "날짜별 파도 예보와 읽는 법",
      html: `<p>2026-12-29 조회 기준입니다. 파도 크기는 모델 값이라 현지 체감과 다를 수 있습니다(서핑숍도 똑같이 경고). 두 값이 다르면 둘 다 적었습니다.</p>
<table>
<tr><th>날짜</th><th>기사키하마 파도(surf-life.blue)</th><th>바람</th><th>Open-Meteo(오후 평균)</th><th>초보 판단</th></tr>
<tr><td>12/29(화) 오후</td><td>0.4~0.5m, 주기 약 10초</td><td>서북서 사이드오프 2.3~4.5m/s, 13~15도</td><td>0.6m, 주기 약 9초</td><td>아주 작음. 물에 익숙해지기 좋음. 일몰 17:18이라 입수는 1시간 남짓</td></tr>
<tr><td>12/30(수)</td><td>0.6~0.7m, 주기 약 11초</td><td>아침 6~10시 북·북북서 2m/s 이하, 12시 이후 북동 온쇼어</td><td>오전 0.9m(주기 6.6초), 오후 0.7m</td><td>가장 좋은 날. 오전 강습(9시) 유리, 12시 이후는 면이 흐트러질 수 있음</td></tr>
<tr><td>12/31(목) 오전</td><td>0시 0.6m, 8시 1.1m, 10시 1.4m. 주기 10.5초에서 5.9초로 짧아짐</td><td>북·북동 3~4m/s, 10시 북동 온쇼어</td><td>오전 0.8m(주기 7.5초)</td><td>7~9시가 무난. 10시 이후는 커지고 어수선</td></tr>
<tr><td>12/31(목) 오후</td><td>12시 1.9m, 14시 2.5m, 16시 2.7m(남동)</td><td>14시 이후 서남서 오프쇼어 4.6~7.6m/s</td><td>오후 1.6m</td><td>초보 피할 것. 두 출처 모두 커진다고 봄(1.6m 대 2.7m로 크기는 어긋남)</td></tr>
<tr><td>1/1(금)</td><td>6시 1.2m, 12시 1.0m, 18시 0.8m(남동)</td><td>서쪽 강한 오프쇼어 8~9m/s, 기온 12시 8도·16시 5도</td><td>오전 1.5m, 오후 1.2m</td><td>바람 강하고 춥고 파도 1m 안팎. 중급 이상 이야기, 초보는 어려움</td></tr>
<tr><td>1/2(토)</td><td>0.4~0.6m, 주기 약 10.5초</td><td>서북서 사이드오프 3~6m/s, 새벽 -1도, 한낮 8도</td><td>0.5~0.6m</td><td>작고 깨끗한 초보 날. 아침이 매우 추움</td></tr>
</table>
<h4>읽는 법</h4>
<ul>
<li><b>주기(초)</b>가 길수록 파도가 정리되어 있고, 짧아지면(6초 안팎) 바람 파도가 섞여 어수선합니다.</li>
<li><b>오프쇼어</b>는 육지에서 바다로 부는 바람이라 파도 면이 깨끗해지고, <b>온쇼어</b>는 반대라 흐트러집니다. 이 해안은 서풍이 오프쇼어입니다.</li>
<li>12/30~1/3은 소조(조수 차가 작은 시기)라 조석 영향이 작습니다. 만조·간조: 12/29 만조 10:15, 12/30 만조 10:56 / 간조 4:20·17:11, 12/31 만조 11:39 / 간조 5:09·18:21.</li>
<li>동네 서핑숍(가키 서프 숍)이 매일 아침 6시에 현장 상태를 '무릎~허벅지' 식으로 블로그에 올립니다. 12/29 아침은 '연말연시에 사이즈 업, 무릎~허벅지, 서풍 미약'이었습니다.</li>
</ul>
<h4>예보·라이브캠 사이트</h4>
<table>
<tr><th>이름</th><th>쓰임</th></tr>
<tr><td><a href="https://www.surf-life.blue/surf/spots/宮崎県/497/" target="_blank">surf-life.blue 木崎浜</a></td><td>일본어. 시간별 파고·주기·바람·조위·수온, 조석표·일출몰. 위 표의 기준 출처</td></tr>
<tr><td><a href="https://marine-api.open-meteo.com/" target="_blank">Open-Meteo 해양 API</a></td><td>영어 데이터. 해안에서 떨어진 모델 값(참고용)</td></tr>
<tr><td><a href="https://media.namiaru.com/pointguide_kisakihama/" target="_blank">なみある? NAMIARU</a></td><td>일본 서퍼용. 라이브캠·LINE 파도 정보(무료 범위 미확인)</td></tr>
<tr><td><a href="https://www.ii-nami.com" target="_blank">ii-nami.com</a></td><td>미야자키 라이브캠(기사키·가에다·아오시마 등)</td></tr>
<tr><td><a href="https://surf-ok.jp/surf-spot-miyazaki-shirahama/" target="_blank">Surf-OK 波予報</a></td><td>날짜별 점수</td></tr>
<tr><td><a href="https://www.umitenki.jp/tenki/5477/area_live/point" target="_blank">海天気 umitenki</a></td><td>기사키하마 계단 앞 실황</td></tr>
<tr><td><a href="https://gakkysurfshop.blogspot.com/" target="_blank">가키 서프 숍 블로그</a></td><td>매일 아침 6시 현장 상태</td></tr>
</table>
<p>기상청 파랑 예보와 surf-forecast·BCM은 이번 조사에서 확인하지 못했습니다.</p>`
    },
    {
      id: "01-winter", group: "surf", title: "겨울 조건 — 수온·웻슈트·해 뜨고 지는 시간",
      html: `<p>12월 평균 수온은 약 21도(월평균 어림), 1월은 약 19도이고 추천 장비는 <b>3mm 세미드라이 웻슈트</b>입니다. 이번 주 예보 수온은 19.5도(surf-life.blue)이고, Open-Meteo 모델은 17.6~18.7도입니다(해안에서 떨어진 점이라 낮게 나옴). 한국 서퍼 후기는 수온 17~19도에 4mm~세미 슈트로 물속은 춥지 않지만 <b>물 밖에서 춥고 로브(걸쳐 입는 가운)가 필수</b>라고 했습니다. 어느 출처든 3mm 세미드라이권이라는 점은 같습니다.</p>
<p>휴가 상공회의소 인터뷰는 '겨울에도 웻슈트 없이 탈 수 있다'고 했지만 위 수온과 맞지 않아 신뢰하지 않았습니다.</p>
<p>장비는 대부분 강습·대여에 포함됩니다. 킬러서프는 진겨울용 웻슈트를 별도 대여합니다(4시간 2,000엔, 1일 4,000엔, 정상가).</p>
<table>
<tr><th>날짜</th><th>일출</th><th>일몰</th><th>만조</th><th>간조</th></tr>
<tr><td>12/29</td><td>7:13</td><td>17:18</td><td>10:15</td><td>21:55</td></tr>
<tr><td>12/30</td><td>7:13</td><td>17:19</td><td>10:56</td><td>4:20·17:11</td></tr>
<tr><td>12/31</td><td>7:13</td><td>17:20</td><td>11:39</td><td>5:09·18:21</td></tr>
<tr><td>1/1</td><td>7:14</td><td>17:20</td><td>0:37·12:27</td><td>6:08·19:37</td></tr>
<tr><td>1/2</td><td>7:14</td><td>17:21</td><td>13:22</td><td>2:30·7:28·20:48</td></tr>
</table>
<p>기온은 12/29~1/2 낮 8~15도, 아침 -1~5도(예보)입니다. 서핑 가능 시간은 해가 지는 17시 20분 전후까지라 12/29 오후는 입수 가능 시간이 1시간 남짓입니다.</p>
<p>출처: <a href="https://en.activityjapan.com/feature/miyazaki_surf_recommended" target="_blank">Activity Japan 월별 수온 표</a>, <a href="https://www.surf-life.blue/surf/spots/宮崎県/497/" target="_blank">surf-life.blue</a>, <a href="https://www.miyazaki-killersurfjapan.com/rental/" target="_blank">킬러서프 대여</a></p>`
    },
    {
      id: "01-shops", group: "surf", title: "대여·강습 가게 고르는 법",
      html: `<p>가격은 세금 포함 '~부터', 2026-12-29 조사 기준입니다. 연말연시 영업·할증은 가게마다 달라서 <b>킬러서프만 공식 공지로 확정</b>(12/29~1/3 무휴, 요금 1.2배)이고 나머지는 정기휴일 규칙이나 가게 정보로 읽은 값입니다.</p>
<table>
<tr><th>가게</th><th>강습</th><th>대여</th><th>연말 영업·할증</th><th>언어</th></tr>
<tr><td>킬러서프</td><td>그룹 90분 5,940엔, 120분 6,930엔, 개인 120분 17,600엔(대여 무료)</td><td>보드 4시간 3,500엔, 웻슈트 1일 2,000엔</td><td>12/29~1/3 무휴 확정, 기본요금 1.2배(강습 약 7,128엔~)</td><td>영어 대응 표기 없음</td></tr>
<tr><td>하이서프</td><td>6,600엔(2시간)</td><td>보드 1일 3,850엔, 웻슈트 1일 2,750엔, 세트 5,500엔</td><td>목요일 정기휴일(12/31). 할증 공지 못 찾음</td><td>영어 페이지·예약 폼 있음</td></tr>
<tr><td>SURF CITY</td><td>6,600엔~(약 1.5시간)</td><td>소프트보드 2시간 3,300엔, 웻슈트 1일 3,300엔</td><td>월요일만 휴관. 연말 공지 못 찾음</td><td>영어 요금 페이지</td></tr>
<tr><td>블래스트</td><td>8,640엔</td><td>숏보드 반일 3,240엔, 웻슈트 반일 2,160엔</td><td>월요일 휴. 연말 미확인</td><td>미확인</td></tr>
<tr><td>가키 서프 숍</td><td>5,500엔~(2시간, 공항 송영 무료)</td><td>-</td><td>연중무휴 표기뿐. 미확인</td><td>미확인</td></tr>
<tr><td>켄고리아 서프 아카데미</td><td>7,700~8,000엔(제3자 목록)</td><td>-</td><td>미확인(별도 예약 달력 확인 필요)</td><td>영어·일본어 가능</td></tr>
<tr><td>미야자키 서프 가이드</td><td>겨울 체험 60분 1인 8,000엔(2명 이상 접수)</td><td>웻슈트 1일 2,000엔</td><td>연말연시 +20% 문구</td><td>일·영·한 메뉴(한국어 응대 인력은 미확인)</td></tr>
</table>
<ul>
<li><b>12/29 늦은 오후</b>(일몰 17:18)에 가능한 것은 사실상 대여입니다(킬러서프 18시까지, 조사 작성자 판단).</li>
<li><b>당일·전날 예약 마감</b>: 하이서프(아소비) 당일 6:00, SURF CITY 당일 12시, 가키 전날 19시, 스마일 전날 17시. 킬러서프는 예약 폼, 서프 가이드는 LINE으로 조율합니다.</li>
<li><b>안전</b>: 하이서프는 태풍·위험한 파도 날 무료 취소·변경, 킬러서프는 수업일 3일 전 13시 이후 1인 6,000엔 취소료(당일 예약은 전화 확인). 미야자키 서프 가이드는 환불 안 됨 표기.</li>
<li><b>영어·한국어</b>: 영어 예약 폼은 하이서프, 영어 요금 페이지는 SURF CITY, 영어 가능은 켄고리아. 한국어로 응대 가능한 가게는 확인하지 못했습니다.</li>
</ul>
<h4>지도 목록에 넣지 못한 곳 (좌표가 조사에 없음)</h4>
<ul>
<li><b>켄고리아 서프 아카데미</b>: 빅웨이브 프로 서퍼가 세운 회원제 클럽·스쿨, 게스트용 별도 예약. 9:00~18:00, 전화 090-5769-4517. 예약 달력은 <a href="https://svu5pqnyzqc5r1doji2b.stores.jp/reserve/kengoria/services" target="_blank">stores.jp</a>. 송영 +2,500엔~. <a href="https://www.carvemag.com/2024/10/kengoria-surf-academy-japan/" target="_blank">Carve 매거진</a></li>
<li><b>미야자키 서프 가이드</b>: 9:00~17:00, 전화 090-8350-8805, <a href="https://lin.ee/0XSwzP0W" target="_blank">공식 LINE</a>. 집합은 아오시마 ANA 호텔 앞, 시작 시각은 파도·바람·조석으로 정함. 가이드 1일 30,000엔(1명), 반일 20,000엔(1명). <a href="https://miyazakisurfguide.com/" target="_blank">공식 사이트</a></li>
<li><b>HADASHI</b>(니치난시): 9~17시 연중무휴, 7,700엔~, 여름 한정 표기. <a href="https://www.asoview.com/base/146670/" target="_blank">아소비</a></li>
<li><b>Mellow Surf Miyazaki</b>: 한국 서퍼 후기에서 '하루 11,000엔 가이드·보드 렌탈'로 소개, <a href="https://www.mellowsurf.co.kr/" target="_blank">한국어 사이트</a>. 연말연시는 미확인.</li>
</ul>`
    },
    {
      id: "01-etiquette", group: "surf", title: "서핑 예절과 로컬 규칙·안전",
      html: `<ul>
<li><b>다국어 주의 인쇄물</b>: 미야자키현 서핑연맹이 영·중·한 주의사항 인쇄물을 만들어 각 서핑숍 등에 비치했습니다. 본문은 공개 페이지에 없으니 가게에서 받으세요. <a href="https://miyazaki-surfing-npo.jp/?p=1045" target="_blank">공지</a></li>
<li><b>라인업 매너</b>(한국 서퍼 후기, 2026-02): 다른 사람과 2m 이상 거리를 두고, 조용히, 차례(로테이션)를 지킵니다. 일본이 엄하다는 소문은 체감상 크지 않았고 모두가 지키는 건 아니었다고 합니다. <a href="https://m.blog.naver.com/12jyp24/224171327531" target="_blank">후기</a></li>
<li><b>쓰레기</b>: 현지 서퍼 인터뷰의 말 — 해변에 떨어진 쓰레기를 한 개라도 들고 나오자. <a href="https://miyazaki-surfing-npo.jp/?p=697" target="_blank">인터뷰</a></li>
<li><b>주차</b>: 기사키하마는 해변 길가 무료 주차입니다. 길이 좁으니 양보하며 이용하고, 규칙이 불안하면 서핑숍에 문의하세요. 오쿠라가하마는 도로 주차 절대 금지. <a href="https://media.namiaru.com/pointguide_kisakihama/" target="_blank">なみある?</a></li>
<li><b>아오시마</b>: 가운데 모래 구역에서만 연습합니다. 양 끝 '도깨비 빨래판' 바위 근처는 위험하고, 롱보더가 많으니 인사이드에서 라인을 막지 않습니다. 7~8월 해수욕 구역 규제와 천연기념물 보호도 있습니다. <a href="https://namip.jp/articles/aoshima" target="_blank">namip</a></li>
<li><b>안전</b>: 미야자키 해상보안부 2026-03 자료는 이안류·급한 기상 변화·실력에 맞지 않는 포인트 선택을 사고 배경으로 꼽습니다(검색 요약만 확인, PDF 본문은 못 읽음). <a href="https://www.kaiho.mlit.go.jp/10kanku/miyazaki/osirase/date/20260330_miyazakisurf.pdf" target="_blank">자료</a></li>
<li><b>외부인 금지 지역</b>: 남쪽 오우라(大浦) 포인트는 지형이 위험하고 외부인 트립이 불가한 로컬 포인트라는 한국어 후기 인용입니다(공식 확인 못 함).</li>
<li>니치난 해안은 SUP 금지(표지판). <a href="https://www.japan.travel/en/destinations/kyushu/miyazaki/miyazaki-surf-sports/" target="_blank">JNTO</a></li>
</ul>`
    },
    {
      id: "01-after", group: "surf", title: "서핑 뒤 샤워·온천·식사",
      html: `<p>기사키하마에는 센터 온수 샤워(200엔)가 있지만 한국어 후기는 겨울에 센터 샤워기를 쓸 수 없었다고 합니다. 대부분의 서퍼가 로브·판초로 갈아입고 숙소나 가게에서 샤워합니다. 킬러서프·하이서프는 샤워·탈의실을 갖췄고, 아오시마에는 무료 야외 샤워와 나기사의 교번 온수 샤워(200엔)가 있습니다.</p>
<table>
<tr><th>이름</th><th>위치(아오시마역 기준)</th><th>요금</th><th>시간</th><th>메모</th></tr>
<tr><td>아오시마 피셔맨즈 비치사이드 호스텔&amp;스파</td><td>200m</td><td>700엔~</td><td>6:00~22:00</td><td>아침 일찍 입욕, 작은 노천탕</td></tr>
<tr><td>청도 온천 지조안</td><td>약 760m</td><td>3,500엔~</td><td>9:00~</td><td>후기: 숙박객 대우가 더 좋음</td></tr>
<tr><td>ANA 홀리데이인 리조트</td><td>약 900m</td><td>1,100엔~</td><td>11:00~22:00</td><td>바다 노천탕, 서퍼·당일 손님 많음</td></tr>
<tr><td>호텔 그란티아 아오시마 태양각(華の湯)</td><td>약 650m</td><td>미확인</td><td>미확인</td><td>항아리·동굴탕 노천</td></tr>
<tr><td>청도 그랜드호텔</td><td>약 450m</td><td>800엔~</td><td>13:00~21:00</td><td>니프티온천에 '휴업 중' 표기, 열렸는지 미확인</td></tr>
<tr><td>고노하나노유</td><td>약 1.9km</td><td>420엔~</td><td>10:00~21:00</td><td>시 자연휴양촌센터</td></tr>
</table>
<p>연말연시 영업은 모두 미확인입니다. 아오시마 쪽 거점에서 아오시마까지는 약 2~3km, 차 5~10분(조사 작성자 판단). 출처: <a href="https://onsen.nifty.com/miyazaki/st-aoshima/" target="_blank">니프티 온천</a>, <a href="https://aumo.jp/articles/28456" target="_blank">aumo</a></p>
<h4>서퍼 식당·카페 (좌표·가격이 확인된 곳은 COAST LIFE뿐)</h4>
<ul>
<li>후지야마 푸딩 미야자키(아오시마역 도보 2분, 카레·푸딩), Pancafe ao(직접 구운 빵·슈크림), 파라보라초 카페(아오시마 식물원 안, 망고 파르페) — 모두 1,000~1,999엔대. <a href="https://tabelog.com/matome/26971/" target="_blank">타베로그</a></li>
<li>한국 서퍼 부부 블로그(2026-01) 추천: 야키도리 켄조(焼き鳥 健造), The Good Days, 츠카다 농장 미야자키 본점. 가격·좌표 미확인. <a href="https://m.blog.naver.com/a_young1220/224145372090" target="_blank">후기</a></li>
<li>현지 서퍼가 인터뷰에서 추천한 식당: NUSA HEADS(스파이시), びろう樹, ひのや, 鳥の屋, OHANA, 一平寿司(레타스 말이 원조). 위치 미확인. <a href="https://miyazaki-surfing-npo.jp/?p=888" target="_blank">인터뷰</a></li>
<li>아오시마 해변공원에서 맥주·햄버거 코스(한국어 JNTO). <a href="https://www.japan.travel/ko/destinations/kyushu/miyazaki/miyazaki-surf-sports/" target="_blank">JNTO</a></li>
<li>치킨난반 원조 '아지노 오구라 본점'(1956년 창업), 竜宮ラーメン(清武) 등은 지역 명물이지만 서퍼 전용 근거는 없습니다. <a href="https://tabelog.com/matome/26371/" target="_blank">타베로그</a></li>
</ul>`
    },
    {
      id: "01-story-holy", group: "story", title: "미야자키는 어떻게 서핑 성지가 됐나",
      html: `<p>시작은 '좋은 파도를 찾던 옛 서퍼들의 입소문'이었습니다. 따뜻한 기후와 연중 들어오는 파도, 세계대회 개최 실적, 그리고 지역이 서퍼를 문화로 받아들인 결과라고 소개됩니다. 미야자키 해안은 남북 약 400km로, 동·남·북 세 방향에서 오는 너울을 받습니다. 현지 서퍼는 '야자수 가로수'를 미야자키의 매력으로 꼽았습니다.</p>
<table>
<tr><th>연도</th><th>일</th></tr>
<tr><td>2017</td><td>ISA 월드 주니어 서핑 챔피언십(오쿠라가하마)</td></tr>
<tr><td>2019년 9월</td><td>ISA 월드서핑게임(기사키하마)</td></tr>
<tr><td>2022년 4월</td><td>기사키하마 서핑센터 개관(소라시도에어 네이밍라이츠 후원)</td></tr>
<tr><td>2026년 11월 6~8일</td><td>WSL 인증 미야자키 프로(QS2000)</td></tr>
</table>
<p>휴가시는 상공회의소가 2017년 대회를 계기로 서핑 이주 사업을 시작해, 연 서퍼 20만 명 이상이 찾는 인구 약 5만 8천 명의 도시가 됐다고 합니다. 시 사업 개시 연도는 2016년(내각부 계획)과 2019년(블로그)으로 출처가 다릅니다.</p>
<p>기사키하마 쪽에서는 인천-미야자키 직항으로 공항에서 20분 안에 바다에 닿는다는 점이 한국 서퍼에게 인기 이유로 꼽힙니다(Keep Surfing, 2026-01).</p>
<p>출처: <a href="https://www.nta.co.jp/akafu/kyushu/miyazaki/surf-trip/" target="_blank">NTA 波乗りトリップ</a>, <a href="https://ja.wikipedia.org/wiki/木崎浜" target="_blank">위키백과 木崎浜</a>, <a href="https://www.japan.travel/ko/destinations/kyushu/miyazaki/miyazaki-surf-sports/" target="_blank">JNTO</a>, <a href="https://manekai.ameba.jp/life/miyazaki-cci/" target="_blank">휴가시 상공회의소 인터뷰</a>, <a href="https://www.chisou.go.jp/tiiki/tiikisaisei/nintei_furusato/plan/45206.pdf" target="_blank">내각부 계획</a></p>`
    },
    {
      id: "01-story-people", group: "story", title: "서핑으로 미야자키에 자리 잡은 사람들",
      html: `<ul>
<li><b>하이서프의 대표</b>: 오사카에서 이주해 2003년에 가게를 열었습니다. 일본서핑연맹(NSA) A급 저지이고 보육사 자격이 있습니다. 이주 시점을 같은 공식 사이트가 '20년 전'과 '35년 전'으로 다르게 적었습니다.</li>
<li><b>킬러서프의 프로 서퍼</b>: 2025년 약 1,400명의 체험 참가자를 맞았습니다.</li>
<li><b>켄고리아의 빅웨이브 서퍼</b>: 11주년을 계기로 2024년부터 회사로 전환했습니다.</li>
<li><b>휴가시의 서퍼</b>: 시 홍보 영상 'Net surfer becomes Real surfer'의 서핑 스승이고 게스트하우스를 운영합니다.</li>
<li><b>미야자키시의 서핑숍 대표</b>: 웻슈트 브랜드 'Sincere'를 만들고, 아들이 기사키하마 로컬입니다.</li>
<li><b>서퍼 출신 사업가</b>: 미야자키에 약 10년 정착해 호텔·카페 등을 세웠습니다(2023년 기사).</li>
</ul>
<p>출처: <a href="https://www.highsurf-miyazaki.com/surfingschool/" target="_blank">하이서프</a>, <a href="https://www.miyazaki-killersurfjapan.com/" target="_blank">킬러서프</a>, <a href="https://www.kengoriasurf.com/en" target="_blank">켄고리아</a>, <a href="https://miyazaki-surfing-npo.jp/?p=697" target="_blank">서핑연맹 인터뷰</a>, <a href="https://oceans.tokyo.jp/article/detail/43167" target="_blank">OCEANS 기사</a></p>`
    },
    {
      id: "01-links", group: "link", title: "서핑 참고 자료 (한국어·영어·일본어·유튜브)",
      html: `<h4>한국어</h4>
<ul>
<li><a href="https://m.blog.naver.com/12jyp24/224171327531" target="_blank">미야자키에서 서핑하기 (2026-02, 겨울 직접 체험: 포인트·보드렌탈·규칙)</a></li>
<li><a href="https://m.blog.naver.com/a_young1220/224145372090" target="_blank">일본 겨울 서핑트립 '미야자키시 편' (Keep Surfing, 2026-01, 기사키하마·무라사키·아오시마 식당)</a></li>
<li><a href="https://m.blog.naver.com/theboss005/223231238395" target="_blank">미야자키 기사키하마 서핑 포인트 (2023-12, 전일본 대회 구경)</a></li>
<li><a href="https://m.blog.naver.com/miyazakisurfing/224233541683" target="_blank">미야자키 여행 feat.서핑 (2026-03, 서핑 강습·캠프 소개)</a></li>
<li><a href="https://www.japan.travel/ko/destinations/kyushu/miyazaki/miyazaki-surf-sports/" target="_blank">일본정부관광국 서핑 소개</a></li>
<li><a href="https://playmiyazaki.com/ko/surf/kizakihama" target="_blank">Play Miyazaki 기자키하마</a></li>
<li><a href="https://gosurfjapan.com/ko/regions/miyazaki" target="_blank">Surf Japan 미야자키(인천 직항·아오시마 기점)</a></li>
<li><a href="https://www.okinawaobaksa.com/info/miyazaki-aoshima-shrine-surfing/" target="_blank">아오시마 서핑 필수 코스(신사·도깨비 빨래판·주차)</a></li>
<li>제목만 확인(본문 못 읽음): <a href="https://blog.naver.com/rubystyle4/224137752237" target="_blank">미야자키 서핑 Day 1 기사키하마·아오시마</a>, <a href="https://blog.naver.com/gokansai/224057944780" target="_blank">일본 미야자키 서핑 여자 혼자 여행기</a></li>
</ul>
<h4>영어</h4>
<ul>
<li><a href="https://thesurfatlas.com/surfing-in-japan/surfing-in-miyazaki/" target="_blank">The Surf Atlas — Surfing in Miyazaki</a></li>
<li><a href="https://en.activityjapan.com/feature/miyazaki_surf_recommended" target="_blank">Activity Japan — 월별 수온·웻슈트 표</a></li>
<li><a href="https://www.japan.travel/en/destinations/kyushu/miyazaki/miyazaki-surf-sports/" target="_blank">JNTO English: Miyazaki Surf Sports</a></li>
<li><a href="https://www.carvemag.com/2024/10/kengoria-surf-academy-japan/" target="_blank">Carve Magazine — Kengoria Surf Academy</a></li>
<li><a href="https://www.highsurf-miyazaki.com/en/" target="_blank">하이서프 영어 페이지</a></li>
<li>제목만 확인: <a href="https://gosurfjapan.com/regions/miyazaki/spots/kisakihama" target="_blank">Kisakihama surf guide (GoSurfJapan)</a>, <a href="https://medium.com/@japanesedadexplains/surfing-in-japan-at-kisakihama-miyazaki-a-world-class-beach-15-minutes-from-the-airport-deec6995ad3b" target="_blank">Surfing in Japan at Kisakihama</a></li>
</ul>
<h4>일본어·공식 자료</h4>
<ul>
<li><a href="https://ja.wikipedia.org/wiki/木崎浜" target="_blank">木崎浜(위키백과)</a></li>
<li><a href="https://media.namiaru.com/pointguide_kisakihama/" target="_blank">なみある? 포인트가이드(기사키·가에다 하구·오쿠라·가네가하마)</a></li>
<li><a href="https://namip.jp/articles/aoshima" target="_blank">Namip 아오시마</a>, <a href="https://namip.jp/articles/koigaura" target="_blank">고이가우라</a></li>
<li><a href="https://www.kanko-miyazaki.jp/golf_surfing/1446" target="_blank">みやざき観光ナビ 木崎浜</a></li>
<li><a href="https://miyazaki-surfing-npo.jp/" target="_blank">宮崎県サーフィン連盟(다국어 주의서·서퍼 인터뷰)</a></li>
<li><a href="https://manekai.ameba.jp/life/miyazaki-cci/" target="_blank">日向市 서핑 이주 인터뷰</a></li>
<li><a href="https://www.nta.co.jp/akafu/kyushu/miyazaki/surf-trip/" target="_blank">日本旅行 波乗りトリップ</a></li>
<li><a href="https://www.miyazaki-killersurfjapan.com/" target="_blank">킬러서프 공식</a>, <a href="https://www.highsurf-miyazaki.com/" target="_blank">하이서프 공식</a></li>
</ul>
<h4>유튜브 (제목만 확인, 내용은 보지 못함)</h4>
<ul>
<li><a href="https://www.youtube.com/watch?v=wCDudIln0wk" target="_blank">NANBAN 「地形が決まった」</a></li>
<li><a href="https://www.youtube.com/watch?v=qL77GQyR4i4" target="_blank">UMK 宮崎ニュース 「宮崎市・サーフスポット木崎浜 #55秒の宮崎旅」</a></li>
<li><a href="https://www.youtube.com/watch?v=dFRuQm0Bf70" target="_blank">Green Noise 「Miyazaki Surf Session: Fast &amp; Powerful Shortboarding」</a></li>
<li><a href="https://www.youtube.com/shorts/VJO-hrw-oAI" target="_blank">VAST Surf Shop 「宮崎衝浪旅行EP2」(중국어권 채널)</a></li>
<li><a href="https://www.youtube.com/@highsurf9851" target="_blank">하이서프 유튜브 채널</a></li>
</ul>
<p>한국어 유튜브 영상은 이번 조사에서 URL을 얻지 못했습니다(미확인).</p>`
    }
  ];

  window.PLACES = (window.PLACES || []).concat(PLACES);
  window.NOTES = (window.NOTES || []).concat(NOTES);
})();
