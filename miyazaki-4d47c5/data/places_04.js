// 먹거리 (조사/04_먹거리.md, 2026-12-29 조사). 좌표는 국토지리원 주소검색 값.
window.PLACES = (window.PLACES || []).concat([
  {
    id: "04-ogura-honten", name: "아지노 오구라 본점", ja: "味のおぐら 本店", en: "Aji no Ogura Honten",
    cat: "food", area: "city", lat: 31.9159, lng: 131.4239, coordOk: true,
    why: "타르타르소스를 얹은 지금의 치킨난반을 퍼뜨린 집으로 알려진 양식당.",
    story: "1956년 2월 21일 창업한 양식당입니다. 타르타르소스 치킨난반의 원조로 알려져 있고, 큰 닭가슴살에 10여 가지 재료로 만든 타르타르를 얹습니다. 단순한 달콤새콤 소스 원형은 노베오카의 나오짱 스타일로 남아 있어, ‘원형(나오짱) 대 타르타르 버전(오구라)’으로 비교해 보는 재미가 있습니다. 창업 연도를 1964년으로 적은 글도 있어 출처마다 다릅니다. 타베로그 양식 百名店(2022, 2025 WEST)입니다. 약 80석에 카운터와 다다미가 있습니다.",
    price: "치킨난반 약 1,010엔(2019년 사진 기준, 최신가 미확인)", hours: "11:00~14:20, 17:00~19:50 / 화·수 휴무",
    days: { "12/29": "closed", "12/30": "closed", "12/31": "unknown", "1/1": "unknown", "1/2": "unknown" },
    daysNote: "화·수 정기휴일 기준으로 12/29·12/30 휴무. 12/31 이후는 공지를 못 찾음 — 0985-22-2296로 확인.",
    parking: "없음", stay: 60, reserve: "예약 불가", phone: "0985-22-2296",
    tip: "창업 연도는 출처에 따라 1956년/1964년. 카운터석이 있어 혼자도 가능.",
    conf: "secondary", pick: 3,
    src: [
      { t: "타베로그(영문)", u: "https://tabelog.com/en/miyazaki/A4501/A450101/45000012/" },
      { t: "츠나구 재팬", u: "https://www.tsunagujapan.com/ko/miyazaki-chicken-nanban-restaurant-top3/" },
      { t: "타베로그 치킨난반 10선", u: "https://tabelog.com/matome/26371/" }
    ]
  },
  {
    id: "04-naochan", name: "나오짱", ja: "直ちゃん", en: "Naochan",
    cat: "food", area: "north", lat: 32.5894, lng: 131.6707, coordOk: true,
    why: "달콤새콤 소스에 담그기만 하는 치킨난반 원형 스타일을 지킨 노베오카의 집.",
    story: "노베오카 쪽 치킨난반의 원형으로 소개되는 가게입니다. 튀김옷을 고안해 달콤새콤한 소스에 담그기만 하는 단순한 난반을 만들었다고 알려져 있습니다. 2014년 4월 현 위치로 옮겼고 타베로그 식당 百名店(2024·2026)에 올랐습니다. 두 가게의 정확한 선후는 이번 조사에서 확인하지 못했습니다. 그래서 ‘누가 진짜 원조’가 아니라 ‘원형 대 타르타르 버전’으로 즐기는 편이 안전합니다.",
    price: "치킨난반 정식 1,000엔", hours: "11:00~13:45, 17:00~19:45(소진 시 종료) / 화 휴무",
    days: { "12/29": "closed", "12/30": "unknown", "12/31": "unknown", "1/1": "unknown", "1/2": "unknown" },
    daysNote: "화 정기휴일 기준 12/29 휴무. 월요일 휴무라는 Retty 기재도 있어 출처에 따라 다름. 연말 공지 없음 — 0982-32-2052 확인.",
    parking: "3대+ 유료", stay: 60, reserve: "예약 불가·현금만", phone: "0982-32-2052",
    tip: "미야자키시에서 편도 약 90km 전후(추정). 노베오카역 도보 3분. 카운터 8석. 휴무일 표기가 출처에 따라 다름.",
    conf: "secondary", pick: 1,
    src: [
      { t: "타베로그(영문)", u: "https://tabelog.com/en/miyazaki/A4505/A450501/45000063/" },
      { t: "Retty", u: "https://retty.me/restaurant/100000025950/" },
      { t: "츠나구 재팬", u: "https://www.tsunagujapan.com/ko/miyazaki-chicken-nanban-restaurant-top3/" }
    ]
  },
  {
    id: "04-gunkei-kakushigura", name: "군케이 가쿠시구라", ja: "ぐんけい 隠蔵", en: "Gunkei Kakushigura",
    cat: "food", area: "city", lat: 31.9137, lng: 131.4205, coordOk: true,
    why: "직영 농장 지돗코를 숯불·닭회·쓰쿠네로 먹는 집. 연말연시에도 쉬지 않는다고 공지함.",
    story: "직영 농장에서 기른 지돗코를 내는 가게로, 일본 전통 창고 같은 건물이 특징입니다. 숯불 지돗코는 구운 소금과 유자후추로 먹고, 쓰쿠네는 노른자에 찍습니다. 모래주머니 매운 요리, 닭밥, 소주 ‘햐쿠넨노코도쿠’도 메뉴에 있습니다. 창업 대표가 지돗코 조합 포스터에 실린 적이 있습니다. 공식 공지(2026-12-16)로 12/29~1/3에 쉬지 않고 영업한다고 확인된 몇 안 되는 곳입니다.",
    price: "객단가 3,000~3,999엔, 오토시 300엔, 닭회 모둠 1,600엔(리뷰)", hours: "17:00~24:00(LO 23:00) / 정기휴일 없음",
    days: { "12/29": "open", "12/30": "open", "12/31": "open", "1/1": "open", "1/2": "short" },
    daysNote: "공식 공지(2026-12-16): 연말연시 쉬지 않고 영업. 1/2·1/3은 닭 입고 사정으로 생 메뉴(회·타타키류) 중단, 가열 메뉴는 정상. 1/4~6 휴업.",
    parking: "없음", stay: 90, reserve: "예약 가능", phone: "0985-28-4365",
    tip: "12/31 밤은 예약 권장. 카운터석은 있으나 ‘혼자 환영’ 기재는 없음.",
    conf: "official", pick: 3,
    src: [
      { t: "공식 연말연시 공지", u: "https://www.gunkei.jp/2026/12/16/%e5%b9%b4%e6%9c%ab%e5%b9%b4%e5%a7%8b%e5%96%b6%e6%a5%ad%e3%81%ae%e3%81%8a%e7%9f%a5%e3%82%89%e3%81%9b-5/" },
      { t: "타베로그(영문)", u: "https://tabelog.com/en/miyazaki/A4501/A450101/45000049/" },
      { t: "Japan Travel", u: "https://www.japan.travel/en/gastronomy/article-king-of-the-free-range/" }
    ]
  },
  {
    id: "04-gunkei-ekimae", name: "군케이 미야자키 에키마에점", ja: "ぐんけい 宮崎駅前店", en: "Gunkei Miyazaki Ekimae",
    cat: "food", area: "city", lat: 31.9160, lng: 131.4314, coordOk: true,
    why: "역 서쪽 출구 1분. 낮부터 열어 혼자 점심 지돗코를 먹기 쉬운 군케이.",
    story: "2012년 1월 28일 문을 연 군케이의 역 앞 점포입니다. 40석에 카운터·다다미·개실이 있습니다. 가쿠시구라가 저녁 전용인 데 비해 낮 12시부터 열어서 점심 지돗코와 난반을 먹기 쉽습니다. 공식 공지로 연말연시에도 쉬지 않고 영업하며, 12/28~1/3은 서비스 런치 없이 통상 메뉴만 냅니다.",
    price: "객단가 3,000~3,999엔(공식)/4,000~4,999엔(리뷰), 오토시 300엔", hours: "12:00~22:30(LO 22:00) / 부정기 휴무",
    days: { "12/29": "open", "12/30": "open", "12/31": "open", "1/1": "open", "1/2": "short" },
    daysNote: "공식 공지(2026-12-16): 연말연시 쉬지 않고 영업. 1/2·1/3은 생 메뉴 중단. 서비스 런치는 쉼. 1/4~6 휴업.",
    parking: "없음", stay: 75, reserve: "예약 가능(2시간 제한)", phone: "0985-33-9001",
    tip: "역 서쪽 출구에서 도보 1분.",
    conf: "official", pick: 2,
    src: [
      { t: "공식 연말연시 공지", u: "https://www.gunkei.jp/2026/12/16/%e5%b9%b4%e6%9c%ab%e5%b9%b4%e5%a7%8b%e5%96%b6%e6%a5%ad%e3%81%ae%e3%81%8a%e7%9f%a5%e3%82%89%e3%81%9b-5/" },
      { t: "타베로그(영문)", u: "https://tabelog.com/en/miyazaki/A4501/A450101/45005648/" }
    ]
  },
  {
    id: "04-sanshiro", name: "구쓰로기 산시로", ja: "みやざき地頭鶏炭火焼 くつろぎ 三四郎", en: "Kutsurogi Sanshiro",
    cat: "food", area: "city", lat: 31.9094, lng: 131.4348, coordOk: true,
    why: "산지 직송 지돗코를 숯불로 굽는 이자카야 百名店. 희귀 부위 전문.",
    story: "2014년 7월 문을 열었고 타베로그 이자카야 百名店(2022·2024·2026)에 오른 가게입니다. 지돗코를 산지에서 매일 직송받아 숯불로 굽고, 희귀 부위가 전문입니다. 역에서 도보 10분 정도의 주택가에 있습니다. 34석(호리고타쓰·테이블·카운터)입니다.",
    price: "객단가 4,000~4,999엔(리스팅)/6,000~7,999엔(리뷰)", hours: "18:00~22:00(LO 21:30) / 일 휴무",
    days: { "12/29": "unknown", "12/30": "unknown", "12/31": "unknown", "1/1": "unknown", "1/2": "unknown" },
    daysNote: "일요일 휴무라 1/3은 정기휴일. 12/29~1/2는 연말 공지를 못 찾음 — 전화 확인.",
    parking: "5대", stay: 90, reserve: "전화 예약만(14:00부터 접수)", phone: "0985-31-1888",
    tip: "예약 전화는 14:00부터.",
    conf: "secondary", pick: 1,
    src: [
      { t: "타베로그(영문)", u: "https://tabelog.com/en/miyazaki/A4501/A450101/45007087/" }
    ]
  },
  {
    id: "04-toriemon", name: "도리에몬", ja: "宮崎地鶏 とりえもん", en: "Toriemon",
    cat: "food", area: "city", lat: 31.9142, lng: 131.4217, coordOk: true,
    why: "니시타치 근처에서 지돗코 숯불구이를 부담 적은 가격으로 먹는 집.",
    story: "2011년 11월 5일 문을 연 지돗코 이자카야로, 니시타치 근처에 있습니다. 숯불 닭다리와 근위(모래주머니) 같은 숯불 메뉴 사진이 많이 올라와 있습니다. 26석에 카운터가 있고 정기휴일은 없다고 기재돼 있습니다.",
    price: "닭다리 숯불 780엔, 닭 근위 680엔, 코스 5,000~8,000엔, 2층석 440엔", hours: "17:00~24:00(금·토 ~01:00) / 정기휴일 없음 기재",
    days: { "12/29": "unknown", "12/30": "unknown", "12/31": "unknown", "1/1": "unknown", "1/2": "unknown" },
    daysNote: "정기휴일 없음으로 기재됐지만 연말연시 공지는 못 찾음 — 전화 확인.",
    parking: "없음", stay: 75, reserve: "예약 가능", phone: "0985-71-6235",
    tip: "", conf: "secondary", pick: 1,
    src: [
      { t: "타베로그(영문)", u: "https://tabelog.com/en/miyazaki/A4501/A450101/45006049/" }
    ]
  },
  {
    id: "04-ranbo-honten", name: "란보 본점", ja: "嵐坊 本店", en: "Ranbo Honten",
    cat: "food", area: "city", lat: 31.9391, lng: 131.4388, coordOk: false,
    why: "연중 영업으로 기재된 이자카야. 주차·예약 가능.",
    story: "2021년 2월 27일 개업한 이자카야로 매일 17:00~24:00 연중 영업으로 기재돼 있습니다. 주차가 가능하고 예약도 됩니다. 공식 사이트에는 역 앞 지점 개점 안내가 있으나 연도는 확인하지 못했습니다.",
    price: "객단가 3,000~3,999엔", hours: "17:00~24:00 매일(연중 영업 기재)",
    days: { "12/29": "unknown", "12/30": "unknown", "12/31": "unknown", "1/1": "unknown", "1/2": "unknown" },
    daysNote: "연중 영업으로 기재됐으나 연말연시 공지는 못 찾음 — 0985-27-3913 확인.",
    parking: "가능", stay: 75, reserve: "예약 가능", phone: "0985-27-3913",
    tip: "좌표가 町 단위라 수백 m~1km 오차 가능. 지도 앱에서 가게명으로 다시 확인.",
    conf: "low", pick: 1,
    src: [
      { t: "타베로그(영문)", u: "https://tabelog.com/en/miyazaki/A4501/A450101/45011250/" },
      { t: "공식 사이트", u: "https://www.ranbou-honten.com/" }
    ]
  },
  {
    id: "04-ippei", name: "잇페이", ja: "一平", en: "Ippei",
    cat: "food", area: "city", lat: 31.9078, lng: 131.4269, coordOk: true,
    why: "레터스마키(새우+양상추 김말이)를 만든 원조 스시집. 이야기가 가장 뚜렷한 집 중 하나.",
    story: "1966년 창업한 가족 경영 스시집입니다. 초대 주인이 기존 스시에 없는 새 맛을 찾다 완성한 것이 레터스마키입니다. 새우와 양상추, 매일 아침 만드는 레몬풍 마요네즈를 김으로 만 것입니다. 작곡가인 친구의 채소 편식을 고치려고 만들었다는 일화가 전합니다. 마트·편의점의 ‘샐러드 마키’와 해외 롤의 원형이라고 소개됩니다. 오요도강변에 있고 테이블·다다미 80석입니다.",
    price: "원조 레터스마키 1,300엔(본문 1,100엔으로 어긋남), 게국 650엔, 튀김정식 2,800엔, 회정식 3,100엔", hours: "11:00~14:30, 17:00~21:00(LO 20:30) / 화 휴무(공휴일이면 영업, 다음 수요일 휴무)",
    days: { "12/29": "closed", "12/30": "unknown", "12/31": "unknown", "1/1": "closed", "1/2": "unknown" },
    daysNote: "화 정기휴일로 12/29 휴무. 1/1은 mapple에 휴무 기재(출처 시점 불명), 연말 대체휴무 있음. 연말 공식 공지 없음 — 0985-25-2215 확인.",
    parking: "50대", stay: 75, reserve: "전화 예약(0985-25-2215)", phone: "0985-25-2215",
    tip: "가격이 출처에 따라 다름(1,300엔 대 1,100엔). 카운터 언급은 없음.",
    conf: "secondary", pick: 3,
    src: [
      { t: "잇페이 공식", u: "https://www.ippeihonpo.com/" },
      { t: "마플", u: "https://www.mapple.net/article/18638/" },
      { t: "츠나구 재팬", u: "https://www.tsunagujapan.com/ko/miyazaki-chicken-nanban-restaurant-top3/" }
    ]
  },
  {
    id: "04-odamaki", name: "가마아게 우동 오다마키 본점", ja: "釜揚げうどん 織田薪 本店", en: "Odamaki Honten",
    cat: "food", area: "city", lat: 31.9148, lng: 131.4216, coordOk: true,
    why: "밤 7시에 열어 새벽까지 하는, 술 마신 뒤 마무리 가마아게 우동.",
    story: "삶은 면을 헹구지 않고 솥에서 바로 건져 따뜻한 쯔유에 찍어 먹는 가마아게 우동의 밤 가게입니다. 1978년 창업이라는 소개가 있습니다. 타베로그 우동 百名店(2019·2020·2024)에 올랐습니다. 24석(카운터 6)에 현금만 받고 예약은 안 됩니다. 혼자 가기 좋다고 소개됩니다.",
    price: "가마아게(계란) 850~900엔, 갓 삶은 우동 750엔", hours: "월~금 19:00~01:00, 토 19:00~24:00 / 일 휴무",
    days: { "12/29": "unknown", "12/30": "unknown", "12/31": "unknown", "1/1": "unknown", "1/2": "unknown" },
    daysNote: "일요일 정기휴일이라 1/3은 휴무. 12/29~1/2는 연말 공지를 못 찾음 — 0985-27-9984 확인.",
    parking: "", stay: 45, reserve: "예약 불가·현금만", phone: "0985-27-9984",
    tip: "밤 가게라 저녁 일정 끝에 넣기.",
    conf: "secondary", pick: 2,
    src: [
      { t: "타베로그(영문)", u: "https://tabelog.com/en/miyazaki/A4501/A450101/45001975/" },
      { t: "타베로그 가마아게 우동 9선", u: "https://tabelog.com/matome/13869/" }
    ]
  },
  {
    id: "04-togakushi", name: "가마아게 우동 도가쿠시 본점", ja: "釜揚げうどん 戸隠 本店", en: "Togakushi Honten",
    cat: "food", area: "city", lat: 31.9145, lng: 131.4205, coordOk: true,
    why: "1967년부터 이어 온 새벽 2시까지 하는 가마아게 우동. 달고 진한 유자 쯔유.",
    story: "1967년 창업한 가마아게 우동집입니다. 육수 레시피는 전 주인(가이세키 요리장 출신)에게서 이어받았고 현 주인이 면을 만듭니다. 달고 진한 유자 쯔유라는 소개도 있습니다. 80석(카운터 5)이며 흡연이 가능합니다. 카드는 안 되고 예약도 안 받습니다.",
    price: "미확인", hours: "월~금 19:00~02:00, 토 19:00~02:30 / 일·공휴일 휴무",
    days: { "12/29": "unknown", "12/30": "unknown", "12/31": "unknown", "1/1": "closed", "1/2": "unknown" },
    daysNote: "일·공휴일 정기휴일 기준으로 1/1(공휴일) 휴무. 연말 특별 공지는 못 찾음 — 0985-26-2872 확인.",
    parking: "", stay: 45, reserve: "예약 불가·카드 불가", phone: "0985-26-2872",
    tip: "흡연 가능한 가게.",
    conf: "secondary", pick: 2,
    src: [
      { t: "타베로그(영문)", u: "https://tabelog.com/en/miyazaki/A4501/A450101/45000046/" },
      { t: "타베로그 가마아게 우동 9선", u: "https://tabelog.com/matome/13869/" }
    ]
  },
  {
    id: "04-shigenoi", name: "가마아게 우동 시게노이", ja: "釜あげうどん 重乃井", en: "Shigenoi",
    cat: "food", area: "city", lat: 31.9065, lng: 131.4253, coordOk: true,
    why: "밤 우동집이 많은 가운데 낮에 먹는 가마아게. 제면 모습이 보이고 육수에 약 50년.",
    story: "다시마·표고·가쓰오·고등어포 육수로 약 50년 이어 온 가마아게 우동집입니다. 2019년 리뉴얼했고 제면 모습이 보입니다. 다 먹은 뒤 우동 삶은 물을 쯔유에 부어 마시는 것이 이 집의 먹는 법으로 소개됩니다. 야간 가게들과 달리 낮에 영업합니다.",
    price: "보통 800엔(본문 650엔으로 어긋남), 대 850엔, 초밥 1접시 220엔", hours: "11:00~18:00(18:45까지, 면 소진 시 종료) / 금 휴무+월 1회 목요일",
    days: { "12/29": "unknown", "12/30": "closed", "12/31": "closed", "1/1": "closed", "1/2": "closed" },
    daysNote: "mapple에 12/30~1/7 휴무로 기재(올린 시점 불명) → 12/29만 가능성. 1/1은 금요일 휴무와도 겹침. 0985-24-7367 확인 필수.",
    parking: "", stay: 45, reserve: "", phone: "0985-24-7367",
    tip: "연말 휴무 기재 때문에 갈 수 있는 날이 12/29뿐일 수 있음. 가격이 출처에 따라 다름.",
    conf: "low", pick: 2,
    src: [
      { t: "마플", u: "https://www.mapple.net/article/18638/" },
      { t: "타베로그 가마아게 우동 9선", u: "https://tabelog.com/matome/13869/" }
    ]
  },
  {
    id: "04-masumoto-chuodori", name: "가라멘 마스모토 중앙도리점", ja: "辛麺屋 桝元 宮崎中央通店", en: "Karamen Masumoto Chuo-dori",
    cat: "food", area: "city", lat: 31.9140, lng: 131.4212, coordOk: true,
    why: "12/31 밤에도 24시까지 열려 있다고 공식 공지한 마무리 가라멘.",
    story: "가라멘은 노베오카의 마스모토가 발상지로 소개됩니다. 밀가루와 메밀가루로 만든 곤약 같은 면에 0~30배 매운맛을 고르고, 남은 국물에 밥을 넣어 먹습니다. 이 중앙도리점은 밤 7시부터 새벽까지 여는 점포로, 늦은 밤 마무리용입니다. 공식 공지에 12/31 19:00~24:00, 1/1·1/2는 통상 영업으로 나와 있습니다.",
    price: "가라멘 880엔~(본문 800엔~), 토마토 900엔", hours: "19:00~익일 02:30(금·토 03:30) / 무휴",
    days: { "12/29": "unknown", "12/30": "unknown", "12/31": "short", "1/1": "open", "1/2": "open" },
    daysNote: "공식 공지: 12/31 19:00~24:00(LO 23:30), 1/1·1/2 통상 영업. 12/29·12/30은 표에 없어 통상으로 추정되나 미확인.",
    parking: "", stay: 45, reserve: "", phone: "",
    tip: "혼밥 가능성은 높으나 근거 미확인.",
    conf: "official", pick: 2,
    src: [
      { t: "공식 연말연시 공지", u: "https://www.karamenya-masumoto.com/news/nenmatsunenshi/" },
      { t: "마플", u: "https://www.mapple.net/article/18638/" }
    ]
  },
  {
    id: "04-masquerade", name: "마스크레이드", ja: "マスカレード", en: "Masquerade",
    cat: "food", area: "city", lat: 31.9177, lng: 131.4249, coordOk: true,
    why: "1977년 창업 킷사(찻집)에서 먹는 히가와리 런치 치킨난반.",
    story: "1977년 창업한 킷사(일본식 찻집)입니다. 날마다 바뀌는 히가와리 런치에 치킨난반이 나오는 날이 있습니다. 타베로그 점수는 3.50으로 소개됩니다.",
    price: "런치 1,000~1,999엔대", hours: "미확인 / 일·공휴일 휴무",
    days: { "12/29": "unknown", "12/30": "unknown", "12/31": "unknown", "1/1": "unknown", "1/2": "unknown" },
    daysNote: "일·공휴일 휴무라 1/1은 쉴 가능성. 연말 공지는 못 찾음 — 0985-26-0133 확인.",
    parking: "", stay: 45, reserve: "", phone: "0985-26-0133",
    tip: "", conf: "low", pick: 1,
    src: [
      { t: "타베로그 치킨난반 10선", u: "https://tabelog.com/matome/26371/" }
    ]
  },
  {
    id: "04-grill-ranman", name: "그릴 란만", ja: "GRILL 爛漫", en: "Grill Ranman",
    cat: "food", area: "city", lat: 31.9152, lng: 131.4208, coordOk: true,
    why: "40년 넘은 노포 양식당. 가슴살 난반과 자가제 타르타르.",
    story: "40년 이상 된 노포 양식당입니다. 닭가슴살 난반과 자가제 타르타르소스를 내고, 점심시간에는 줄이 선다고 소개됩니다.",
    price: "미확인", hours: "미확인 / 화·수 휴무",
    days: { "12/29": "closed", "12/30": "closed", "12/31": "unknown", "1/1": "unknown", "1/2": "unknown" },
    daysNote: "화·수 정기휴일 기준으로 12/29·12/30 휴무. 12/31 이후는 공지를 못 찾음 — 0985-28-4011 확인.",
    parking: "", stay: 60, reserve: "", phone: "0985-28-4011",
    tip: "점심에 줄이 생김.", conf: "low", pick: 1,
    src: [
      { t: "타베로그 치킨난반 10선", u: "https://tabelog.com/matome/26371/" }
    ]
  },
  {
    id: "04-rakui", name: "호노오노마이 라쿠이 미야자키역점", ja: "炎の舞 楽粋", en: "Honoo no Mai Rakui",
    cat: "food", area: "city", lat: 31.9155, lng: 131.4319, coordOk: true,
    why: "역 구내에서 짚불구이 가다랑어 타타키와 미야자키규를 먹는 곳.",
    story: "JR 미야자키역 구내 아뮤플라자 히무카 기라메키 시장 안에 있습니다. 짚불구이 가다랑어 타타키와 미야자키규 짚불 스테이크를 냅니다. 연중무휴로 기재돼 있습니다. 건물 자체의 연말연시 휴관 여부는 확인하지 못했습니다.",
    price: "점심 1,000엔~, 저녁 3,000엔~", hours: "11:00~15:00, 17:00~22:00(금·토 23:00) / 연중무휴 기재",
    days: { "12/29": "unknown", "12/30": "unknown", "12/31": "unknown", "1/1": "unknown", "1/2": "unknown" },
    daysNote: "연중무휴로 기재됐으나 건물(아뮤플라자)이 ‘연말연시 영업시간 변경 가능’이라고만 공지하고 일정 미게시. 확정 아님.",
    parking: "", stay: 60, reserve: "", phone: "",
    tip: "혼밥 가능 여부는 미확인.", conf: "secondary", pick: 1,
    src: [
      { t: "GLT 맛집 9선", u: "https://www.gltjp.com/ko/article/item/21330/" },
      { t: "아뮤플라자 영업시간", u: "https://www.amu-miyazaki.com/information/hours/" }
    ]
  },
  {
    id: "04-yataibone", name: "야타이보네 본점", ja: "ラーメン 屋台ぼね", en: "Yataibone",
    cat: "food", area: "city", lat: 31.9205, lng: 131.4556, coordOk: true,
    why: "중앙도매시장 안의 라멘집. 3종 육수 돼지뼈 라멘.",
    story: "중앙도매시장 안에 있는 라멘집으로 3종 육수의 돈코쓰를 냅니다. 700엔대부터이고 카드는 안 됩니다. 점심 중심(10:30~14:00)이고 토·일·공휴일은 쉽니다.",
    price: "700엔~", hours: "10:30~14:00 / 토·일·공휴일 휴무",
    days: { "12/29": "unknown", "12/30": "unknown", "12/31": "unknown", "1/1": "closed", "1/2": "closed" },
    daysNote: "정기휴일 기준 1/1(공휴일)·1/2(토) 휴무. 도매시장 연말 휴무 가능성 높으나 12/29~31은 미확인.",
    parking: "", stay: 40, reserve: "카드 불가", phone: "",
    tip: "연말 휴무 가능성 높음.", conf: "secondary", pick: 1,
    src: [
      { t: "GLT 맛집 9선", u: "https://www.gltjp.com/ko/article/item/21330/" }
    ]
  },
  {
    id: "04-aoshima-coffee", name: "아오시마 커피", ja: "AOSHIMA COFFEE", en: "Aoshima Coffee",
    cat: "cafe", area: "aoshima", lat: 31.8025, lng: 131.4677, coordOk: true,
    why: "아오시마 바로 앞 자가제 베이글 카페. 아침 8시부터.",
    story: "2019년 4월 13일 문을 연 베이글 카페로, 베이글을 직접 만듭니다. 혼자 가기에도 우호적이라고 기재돼 있습니다. 青島BAR 건물 2층에 있습니다.",
    price: "평균 ~999엔", hours: "08:00~16:00 / 월·화 휴무",
    days: { "12/29": "closed", "12/30": "open", "12/31": "open", "1/1": "unknown", "1/2": "unknown" },
    daysNote: "정기휴일 판정: 12/29(화) 휴무, 12/30(수)·12/31(목)은 영업일. 연말 공지는 없어 현지 확인 권장. 1/1·1/2는 판정 없음.",
    parking: "없음", stay: 45, reserve: "예약 가능", phone: "080-5602-2788",
    tip: "", conf: "secondary", pick: 2,
    src: [
      { t: "타베로그(영문)", u: "https://tabelog.com/en/miyazaki/A4501/A450101/45010074/" }
    ]
  },
  {
    id: "04-aoshima-dining", name: "아오시마 다이닝 인 더 가든", ja: "アオシマ ダイニング イン ザ ガーデン", en: "Aoshima Dining in the Garden",
    cat: "food", area: "aoshima", lat: 31.8022, lng: 131.4690, coordOk: true,
    why: "아오시마 신사 입구에서 먹는 점심. 주차 가능.",
    story: "아오시마 신사 입구에 있는 식당입니다. 햄버그 정식이 1,480엔(리뷰)으로 소개됩니다. 주차가 가능하고 예약은 받지 않습니다.",
    price: "햄버그 정식 1,480엔(리뷰)", hours: "10:00~15:00 매일",
    days: { "12/29": "unknown", "12/30": "unknown", "12/31": "unknown", "1/1": "unknown", "1/2": "unknown" },
    daysNote: "휴무 기재 없음(매일 10~15시). 연말 공지는 못 찾음 — 0985-65-1121 확인.",
    parking: "가능", stay: 60, reserve: "예약 불가", phone: "0985-65-1121",
    tip: "", conf: "secondary", pick: 1,
    src: [
      { t: "타베로그(영문)", u: "https://tabelog.com/en/miyazaki/A4501/A450101/45012676/" }
    ]
  },
  {
    id: "04-uminoie", name: "우미노이에", ja: "uminoie", en: "uminoie",
    cat: "cafe", area: "aoshima", lat: 31.8011, lng: 131.4679, coordOk: false,
    why: "아오시마 비치파크 안의 커피 스탠드. 해변 산책 중 한 잔.",
    story: "아오시마 비치파크 안에 있는 커피 스탠드입니다. 수요일에 쉽니다. 주차장이나 예약은 따로 없다고 기재돼 있습니다.",
    price: "평균 ~999엔", hours: "10:00~17:00 / 수 휴무",
    days: { "12/29": "unknown", "12/30": "closed", "12/31": "unknown", "1/1": "unknown", "1/2": "unknown" },
    daysNote: "수 정기휴일 기준으로 12/30 휴무. 나머지는 연말 공지 없음.",
    parking: "없음", stay: 20, reserve: "", phone: "",
    tip: "좌표가 町 단위라 수백 m 오차 가능. 비치파크 안에서 찾기.",
    conf: "low", pick: 1,
    src: [
      { t: "타베로그(영문)", u: "https://tabelog.com/en/miyazaki/A4501/A450101/45011912/" }
    ]
  },
  {
    id: "04-koishiro-coffee", name: "코이시로 커피", ja: "恋史郎コーヒー", en: "Koishiro Coffee",
    cat: "cafe", area: "city", lat: 31.9149, lng: 131.4239, coordOk: true,
    why: "첫째 아들 이름을 가게 이름으로 한 스페셜티 커피집. 에티오피아 라이트 로스트.",
    story: "주인이 첫째 아들의 이름을 가게 이름으로 삼았습니다. 2015년 8월 추출 전문으로 시작해 약 3년 뒤 자가 로스팅을 시작했습니다. 에티오피아 라이트 로스트에 충격을 받은 것이 계기로 소개됩니다. 스콘 300엔, 와플 300엔, 파운드케이크 380엔의 간단한 먹거리가 있습니다.",
    price: "스콘 300엔, 와플 300엔, 파운드 380엔", hours: "11:00~19:00(일·공휴일 18:00까지) / 정기휴일 부정기",
    days: { "12/29": "unknown", "12/30": "unknown", "12/31": "unknown", "1/1": "unknown", "1/2": "unknown" },
    daysNote: "정기휴일이 부정기. 연말 공지는 못 찾음 — 인스타·구글맵으로 확인.",
    parking: "", stay: 30, reserve: "", phone: "",
    tip: "", conf: "secondary", pick: 2,
    src: [
      { t: "월커플러스", u: "https://www.walkerplus.com/article/1095447/" }
    ]
  },
  {
    id: "04-garage-roastery", name: "가라지 커피 로스터리 시오지점", ja: "GARAGE COFFEE ROASTERY", en: "Garage Coffee Roastery",
    cat: "cafe", area: "city", lat: 31.9700, lng: 131.4669, coordOk: true,
    why: "2024년 6월 연 로스터리 겸 2호점. 시내에서 북쪽으로 조금 떨어짐.",
    story: "2017년 아오바초에 1호점을 열었고 2018년 역 앞 아미로드로 옮겼으며, 2024년 6월 로스터리 겸 2호점을 열었습니다. 이 시오지점이 그 로스터리점입니다.",
    price: "미확인", hours: "11:00~18:00(금·토·일 10:00부터) / 정기휴일 없음",
    days: { "12/29": "unknown", "12/30": "unknown", "12/31": "unknown", "1/1": "unknown", "1/2": "unknown" },
    daysNote: "정기휴일 없음으로 기재. 연말 공지는 못 찾음.",
    parking: "", stay: 30, reserve: "", phone: "",
    tip: "역 앞 카페점(04-garage-coffee-ekimae)과 같은 가게군. 가는 곳 확인.",
    conf: "secondary", pick: 1,
    src: [
      { t: "월커플러스", u: "https://www.walkerplus.com/article/1281871/2.html" }
    ]
  },
  {
    id: "04-hideji-beer", name: "히데지 맥주 무카바키 양조장", ja: "宮崎ひでじビール", en: "Miyazaki Hideji Beer",
    cat: "cafe", area: "north", lat: 32.5822, lng: 131.6651, coordOk: false,
    why: "노베오카의 크래프트 맥주 양조장 직판. 12/30까지 쉬지 않고 영업.",
    story: "노베오카의 크래프트 맥주 양조장입니다. 라거·페일에일·다크라거·화이트 바이젠이 있고, 겨울 한정 스타우트를 12/4에 발매한다고 안내됩니다. 견학은 페이지 링크만 확인했습니다. 직판 숍은 공식 12/28 공지에서 12/30까지 쉬지 않고 영업한다고 합니다.",
    price: "미확인", hours: "미확인(직판 숍)",
    days: { "12/29": "open", "12/30": "open", "12/31": "unknown", "1/1": "unknown", "1/2": "unknown" },
    daysNote: "공식 공지(12/28): 12/30(수)까지 쉬지 않고 영업. 12/31 이후는 공지에 없음.",
    parking: "", stay: 30, reserve: "견학은 확인 못 함", phone: "0982-39-0090",
    tip: "미야자키시에서 먼 노베오카. 좌표가 町 단위. 운전 시 시음 불가.",
    conf: "official", pick: 1,
    src: [
      { t: "공식 사이트", u: "https://www.hideji-beer.jp/" },
      { t: "공식 연말연시 공지", u: "https://hideji-beer.jp/2026/12/28/%e5%b9%b4%e6%9c%ab%e5%b9%b4%e5%a7%8b%e3%81%ae%e5%96%b6%e6%a5%ad%e3%81%ab%e3%81%a4%e3%81%84%e3%81%a6/" }
    ]
  },
  {
    id: "04-kirishima-factory-garden", name: "기리시마 팩토리 가든", ja: "霧島ファクトリーガーデン", en: "Kirishima Factory Garden",
    cat: "exp", area: "inland", lat: 31.7419, lng: 131.0605, coordOk: true,
    why: "기리시마 주조 소주 공장 견학. 무료, 시음 있음. 12/30~1/1은 전관 휴업.",
    story: "소주 회사 기리시마 주조의 견학 시설입니다. 평소 견학은 하루 5회·60분·예약제(인터넷)이고 무료이며 시음이 있습니다(운전자·미성년 불가). 12/26~12/29는 가이드 견학(11:00·13:30, 예약) 또는 자유견학(10:00~16:30, 예약 불필요)이 가능합니다. 12/30~1/1은 전관 휴업이고 1/2~1/3 견학이 재개됩니다. 미야자키공항에서 차로 45분이라고 공식 사이트에 적혀 있습니다.",
    price: "무료", hours: "견학 1일 5회·60분(예약제) / 연말 일정은 daysNote 참고",
    days: { "12/29": "open", "12/30": "closed", "12/31": "closed", "1/1": "closed", "1/2": "open" },
    daysNote: "공식: 12/29까지 견학(가이드 또는 자유견학), 12/30~1/1 전관 휴업, 1/2~1/3 견학 재개. 12/29 기리노쿠라 베이커리 임시 영업.",
    parking: "", stay: 90, reserve: "인터넷 예약(가이드 견학)", phone: "0986-21-8111",
    tip: "시내에서 편도 1시간 이상(추정). 운전자는 시음 불가.",
    conf: "official", pick: 1,
    src: [
      { t: "공식 사이트", u: "https://www.kirishima-fg.jp/" },
      { t: "공식 견학 안내", u: "https://www.kirishima-fg.jp/factory/" },
      { t: "루루부", u: "https://rurubu.jp/andmore/spot/80041327" }
    ]
  },
  {
    id: "04-kuroki-honten", name: "구로키 본텐", ja: "黒木本店", en: "Kuroki Honten",
    cat: "exp", area: "north", lat: 32.1504, lng: 131.5265, coordOk: false,
    why: "소주 ‘햐쿠넨노코도쿠’를 만드는 다카나베초의 양조장.",
    story: "다카나베초의 소주 양조장으로, 소주 ‘햐쿠넨노코도쿠’가 군케이 가쿠시구라 메뉴에서 판매됩니다. 공식 사이트에 견학 안내 페이지는 없고 공지는 페이스북으로만 올린다고 적혀 있습니다. 견학 여부와 연말 휴무는 확인하지 못했습니다.",
    price: "미확인", hours: "미확인",
    days: { "12/29": "unknown", "12/30": "unknown", "12/31": "unknown", "1/1": "unknown", "1/2": "unknown" },
    daysNote: "견학 예약·연말 휴무 근거를 못 찾음.",
    parking: "", stay: 0, reserve: "", phone: "",
    tip: "좌표가 町 단위(児湯郡高鍋町). 견학이 되는지부터 확인 필요.",
    conf: "low", pick: 1,
    src: [
      { t: "Japan Travel", u: "https://www.japan.travel/en/gastronomy/article-king-of-the-free-range/" },
      { t: "공식 사이트", u: "https://www.kurokihonten.co.jp/" }
    ]
  },
  {
    id: "04-masumoto-nobeoka", name: "마스모토 본점(노베오카)", ja: "辛麺屋 桝元 本店", en: "Karamen Masumoto Honten",
    cat: "food", area: "north", lat: 32.5805, lng: 131.6681, coordOk: true,
    why: "가라멘 발상지로 소개되는 노베오카 본점. 1/1·1/2 통상 영업.",
    story: "가라멘의 발상지로 소개되는 마스모토의 노베오카 본점입니다. 1986년 개업이라는 소개가 있으나 여러 점포가 본점을 자처하며, 공식 사이트상 본점은 本町1-1-11이라고 타베로그에 주석이 있습니다. 카운터만 있습니다. 원조 가라멘은 레귤러 1,020엔~, 스몰 880엔~(세금 포함)입니다.",
    price: "원조 가라멘 레귤러 1,020엔~, 스몰 880엔~", hours: "19:00~03:00 매일(LO 02:30)",
    days: { "12/29": "unknown", "12/30": "unknown", "12/31": "short", "1/1": "open", "1/2": "open" },
    daysNote: "공식 공지: 12/31 11:00~15:00(LO 14:30), 1/1·1/2 통상 영업. 12/29·12/30은 표에 없음.",
    parking: "없음", stay: 45, reserve: "예약 불가·카운터만", phone: "",
    tip: "미야자키시에서 먼 노베오카. 본점 표기가 출처에 따라 어긋남. 위 영업시간(19:00~)은 타베로그 값이며 공식 12/31 값은 낮 시간.",
    conf: "official", pick: 1,
    src: [
      { t: "공식 연말연시 공지", u: "https://www.karamenya-masumoto.com/news/nenmatsunenshi/" },
      { t: "타베로그(영문)", u: "https://tabelog.com/en/miyazaki/A4505/A450501/45000110/" },
      { t: "공식 사이트", u: "https://www.karamenya-masumoto.com/" }
    ]
  },
  {
    id: "04-gyorenmaru", name: "우오노사토 교렌마루", ja: "魚の里 漁連丸", en: "Uonosato Gyorenmaru",
    cat: "food", area: "city", lat: 31.9052, lng: 131.4567, coordOk: false,
    why: "마루테쓰 수산 직영 해산물 식당. 점심 1,000엔대부터.",
    story: "마루테쓰 수산이 직영하는 해산물 식당입니다. 점심 11:00~15:00이고 주말과 일부 날에는 저녁도 엽니다. 무휴로 기재돼 있습니다.",
    price: "점심 1,000엔~", hours: "11:00~15:00(주·말 17:00~21:00) / 무휴 기재",
    days: { "12/29": "unknown", "12/30": "unknown", "12/31": "unknown", "1/1": "unknown", "1/2": "unknown" },
    daysNote: "무휴로 기재됐으나 연말연시 공지는 못 찾음.",
    parking: "", stay: 60, reserve: "", phone: "",
    tip: "좌표가 町 단위라 수백 m~1km 오차 가능.", conf: "low", pick: 1,
    src: [
      { t: "GLT 맛집 9선", u: "https://www.gltjp.com/ko/article/item/21330/" }
    ]
  },
  {
    id: "04-cafe-kanna", name: "지돗코 외 카페 칸나(공항)", ja: "カフェ カンナ 宮崎空港", en: "Cafe Kanna (Miyazaki Airport)",
    cat: "food", area: "city", lat: 31.8788, lng: 131.4488, coordOk: false,
    why: "공항 건물 2층. 렌터카 반납일(1/3) 치킨난반 핫샌드.",
    story: "미야자키공항 건물 2층에 있습니다. 치킨난반 핫샌드(1,000~1,999엔)가 소개됩니다. 렌터카를 반납하는 1/3에 간단히 먹을 후보입니다. 영업시간은 확인하지 못했습니다.",
    price: "치킨난반 핫샌드 1,000~1,999엔", hours: "미확인",
    days: { "12/29": "unknown", "12/30": "unknown", "12/31": "unknown", "1/1": "unknown", "1/2": "unknown" },
    daysNote: "시간·연말 공지 모두 미확인.",
    parking: "", stay: 30, reserve: "", phone: "0985-51-5111",
    tip: "가게 이름 표기가 원본에서 ‘지돗코 외 카페 칸나’라 일본어명은 추정. 구글맵에서 공항 2층으로 확인. 좌표는 町 단위.",
    conf: "low", pick: 1,
    src: [
      { t: "타베로그 치킨난반 10선", u: "https://tabelog.com/matome/26371/" }
    ]
  },
  {
    id: "04-clayton-house", name: "구레이튼 하우스 오시마 본점", ja: "クレイトンハウス 大島本店", en: "Clayton House Oshima",
    cat: "food", area: "city", lat: 31.9429, lng: 131.4406, coordOk: false,
    why: "택시기사가 추천한 4종 타르타르 치킨난반.",
    story: "4종의 타르타르소스 치킨난반을 내는 가게로, 택시기사 추천 가게 목록에 올랐습니다.",
    price: "1,000~1,999엔", hours: "미확인",
    days: { "12/29": "unknown", "12/30": "unknown", "12/31": "unknown", "1/1": "unknown", "1/2": "unknown" },
    daysNote: "시간·연말 공지 모두 미확인.",
    parking: "", stay: 60, reserve: "", phone: "0985-24-0553",
    tip: "좌표가 町 단위라 오차 가능.", conf: "low", pick: 1,
    src: [
      { t: "타베로그 치킨난반 10선", u: "https://tabelog.com/matome/26371/" },
      { t: "타베로그 택시기사 추천 8선", u: "https://tabelog.com/matome/32721/" }
    ]
  },
  {
    id: "04-okuno-udon", name: "오쿠노 우동점", ja: "おくのうどん店", en: "Okuno Udon",
    cat: "food", area: "city", lat: 31.8959, lng: 131.4098, coordOk: true,
    why: "택시기사 추천 목록에 오른 동네 우동집. 1,000엔 이하.",
    story: "택시기사 추천 8선에 올라온 우동집입니다. 가격대는 999엔 이하로 소개됩니다. 영업시간은 확인하지 못했습니다.",
    price: "~999엔", hours: "미확인",
    days: { "12/29": "unknown", "12/30": "unknown", "12/31": "unknown", "1/1": "unknown", "1/2": "unknown" },
    daysNote: "시간·연말 공지 모두 미확인.",
    parking: "", stay: 40, reserve: "", phone: "0985-54-1586",
    tip: "", conf: "low", pick: 1,
    src: [
      { t: "타베로그 택시기사 추천 8선", u: "https://tabelog.com/matome/32721/" }
    ]
  },
  {
    id: "04-satoimo", name: "사토이모", ja: "さといも", en: "Satoimo",
    cat: "food", area: "city", lat: 31.9361, lng: 131.4382, coordOk: true,
    why: "택시기사 추천 목록의 미야자키 라멘집. 수요일 휴무.",
    story: "택시기사 추천 8선에 오른 라멘집입니다. 미야자키 라멘은 돈코쓰 베이스의 흰 국물로, 담백한 것부터 진한 것까지 폭이 넓다고 소개됩니다.",
    price: "미확인", hours: "미확인 / 수 휴무",
    days: { "12/29": "unknown", "12/30": "closed", "12/31": "unknown", "1/1": "unknown", "1/2": "unknown" },
    daysNote: "수 정기휴일 기준으로 12/30 휴무. 나머지는 공지 없음.",
    parking: "", stay: 40, reserve: "", phone: "0985-32-6868",
    tip: "", conf: "low", pick: 1,
    src: [
      { t: "타베로그 택시기사 추천 8선", u: "https://tabelog.com/matome/32721/" },
      { t: "마플", u: "https://www.mapple.net/article/18638/" }
    ]
  },
  {
    id: "04-okashi-hidaka", name: "오카시노 히다카 본점", ja: "お菓子の日高 本店", en: "Okashi no Hidaka Honten",
    cat: "cafe", area: "city", lat: 31.9129, lng: 131.4224, coordOk: true,
    why: "‘난자코랴 다이후쿠’를 파는 과자점. 선물용.",
    story: "‘난자코랴 다이후쿠’가 선물로 소개되는 과자점 본점입니다. 시간과 연말 영업은 확인하지 못했습니다.",
    price: "미확인", hours: "미확인",
    days: { "12/29": "unknown", "12/30": "unknown", "12/31": "unknown", "1/1": "unknown", "1/2": "unknown" },
    daysNote: "시간·연말 공지 모두 미확인.",
    parking: "", stay: 15, reserve: "", phone: "0985-25-5300",
    tip: "", conf: "low", pick: 1,
    src: [
      { t: "타베로그 택시기사 추천 8선", u: "https://tabelog.com/matome/32721/" }
    ]
  },
  {
    id: "04-picnic-club", name: "아오시마 피크닉 클럽 레스토랑", ja: "AOSHIMA PICNIC CLUB RESTAURANT", en: "Aoshima Picnic Club Restaurant",
    cat: "food", area: "aoshima", lat: 31.8096, lng: 131.4560, coordOk: true,
    why: "가에다 쪽 거점 바로 옆. 아침 7시부터 여는 브런치.",
    story: "こどものくに CLUBHOUSE 2층에 있는 브런치 식당입니다. 무첨가 빵과 오사카 수제 버거 가게 셰프의 노하우를 내세웁니다. 모닝 7:00~9:00, 런치 11:00~15:00(브런치 글 기준)입니다. 12/29~1/3 영업은 미확인이라 전화가 필요합니다.",
    price: "버터밀크 팬케이크 1,280엔, 크로크마담 1,560엔, 클래식 버거 1,560엔", hours: "평일 9:00~18:00(음식 LO 16:00), 토·일·공휴일 7:00~18:00",
    days: { "12/29": "unknown", "12/30": "unknown", "12/31": "unknown", "1/1": "unknown", "1/2": "unknown" },
    daysNote: "연말연시 영업 미확인 — 050-3690-9137 전화 필요.",
    parking: "", stay: 60, reserve: "", phone: "050-3690-9137",
    tip: "", conf: "secondary", pick: 2,
    src: [
      { t: "타베로그(영문)", u: "https://tabelog.com/en/miyazaki/A4501/A450101/45012588/" },
      { t: "브런치 글", u: "https://brunch.co.kr/@travie/1928" }
    ]
  },
  {
    id: "04-aoshima-purin", name: "아오시마 푸딩", ja: "青島プリン", en: "Aoshima Purin",
    cat: "cafe", area: "aoshima", lat: 31.7992, lng: 131.4688, coordOk: true,
    why: "아오시마 걷다 먹는 시오사이 푸딩과 원조 아오시마 우이로 꼬치.",
    story: "시오사이 푸딩(580엔)과 ‘원조 아오시마 우이로 꼬치’(280엔)를 파는 가게입니다. 현지인이 알려준 카페·디저트 4곳 중 하나로 소개됩니다. 영업시간과 연말 영업은 확인하지 못했습니다.",
    price: "시오사이 푸딩 580엔, 우이로 꼬치 280엔", hours: "미확인",
    days: { "12/29": "unknown", "12/30": "unknown", "12/31": "unknown", "1/1": "unknown", "1/2": "unknown" },
    daysNote: "시간·연말 공지 모두 미확인.",
    parking: "", stay: 20, reserve: "", phone: "050-8892-8550",
    tip: "일본어 이름은 青島 표기에서 옮김. 구글맵 검색은 영문 Aoshima Purin도 함께.",
    conf: "low", pick: 2,
    src: [
      { t: "브런치 글", u: "https://brunch.co.kr/@travie/1928" }
    ]
  },
  {
    id: "04-garage-coffee-ekimae", name: "가라지 커피(역 앞)", ja: "GARAGE COFFEE", en: "Garage Coffee",
    cat: "cafe", area: "city", lat: 31.9150, lng: 131.4291, coordOk: true,
    why: "역에서 도보 3분의 핸드드립 커피.",
    story: "역에서 도보 3분인 카페로 핸드드립 700엔~, 콜드브루 650엔, 캐러멜 라떼 630엔입니다. 시오지 로스터리점과 같은 가게군이지만, 이 주소가 지금 카페점인지는 블로그 기준이라 재확인이 필요합니다.",
    price: "핸드드립 700엔~, 콜드브루 650엔, 캐러멜 라떼 630엔", hours: "미확인",
    days: { "12/29": "unknown", "12/30": "unknown", "12/31": "unknown", "1/1": "unknown", "1/2": "unknown" },
    daysNote: "연말 영업 미확인.",
    parking: "", stay: 30, reserve: "", phone: "070-9025-3507",
    tip: "블로그 주소 기준이라 현재 영업 여부 재확인 필요.", conf: "low", pick: 1,
    src: [
      { t: "브런치 글", u: "https://brunch.co.kr/@travie/1928" }
    ]
  },
  {
    id: "04-6zi", name: "6zi", ja: "6zi", en: "6zi",
    cat: "cafe", area: "city", lat: 31.9151, lng: 131.4235, coordOk: true,
    why: "늦은 밤까지 하는 현지인 사랑방 카페 겸 바. 1/2 밤 시내용 후보.",
    story: "늦은 밤까지 영업하는 현지인 사랑방으로 소개되는 카페 겸 바입니다. 일본식 강배전 드립 커피가 400엔~이고 맥주도 팝니다.",
    price: "드립 400엔~", hours: "미확인",
    days: { "12/29": "unknown", "12/30": "unknown", "12/31": "unknown", "1/1": "unknown", "1/2": "unknown" },
    daysNote: "영업시간·연말 영업 미확인.",
    parking: "", stay: 40, reserve: "", phone: "",
    tip: "", conf: "low", pick: 2,
    src: [
      { t: "브런치 글", u: "https://brunch.co.kr/@travie/1928" }
    ]
  },
  {
    id: "04-warabe", name: "치즈만주 공방 와라베", ja: "菓子処 わらべ", en: "Warabe",
    cat: "cafe", area: "city", lat: 31.9074, lng: 131.4381, coordOk: true,
    why: "1984년 창업, 치즈만주를 전국에 퍼뜨린 가게로 소개됨.",
    story: "1984년 창업한 치즈만주 전문점입니다. 치즈만주는 ‘원조’ 주장이 여럿이라 단일 발상지는 확정하지 못했습니다. 고바야시시의 후게쓰도가 1962년 개업해 ‘원조 치즈만주’를 1983년부터 약 3년 개발했다고 하고, 같은 고바야시시의 남국옥도 원조로 소개됩니다. 와라베는 전국에 퍼뜨린 가게로 소개됩니다. 아오시마에는 ‘오카시노 야고로 아오시마점’(0985-65-0238, 치즈만주 130엔)도 있습니다.",
    price: "미확인(야고로 아오시마점 치즈만주 130엔)", hours: "9:00~17:30 / 일 휴무",
    days: { "12/29": "unknown", "12/30": "unknown", "12/31": "unknown", "1/1": "unknown", "1/2": "unknown" },
    daysNote: "일요일 휴무라 1/3은 정기휴일. 12/29~1/2는 공지를 못 찾음 — 0985-23-2043 확인.",
    parking: "5대", stay: 20, reserve: "", phone: "0985-23-2043",
    tip: "원조 논쟁은 단정하지 말고 ‘여러 곳이 원조를 말한다’로.",
    conf: "secondary", pick: 2,
    src: [
      { t: "타베로그 치즈만주 모음", u: "https://tabelog.com/matome/27386/" },
      { t: "루루부", u: "https://rurubu.jp/andmore/spot/80041300" }
    ]
  },
  {
    id: "04-taisei-unagi", name: "우나기 료리 다이세이", ja: "うなぎ料理 大清", en: "Unagi Ryori Taisei",
    cat: "food", area: "nichinan", lat: 31.6146, lng: 131.3772, coordOk: true,
    why: "니치난 잇폰즈리 가다랑어 아부리 重(1,500엔 균일)를 먹는 집.",
    story: "니치난은 잇폰즈리(낚싯대 한 대씩) 가다랑어 수확 일본 1위라고 소개됩니다. 가쓰오 아부리 重은 소스에 담근 가쓰오와 쌀, 구운 가쓰오를 올리고, 토병 국물을 부어 오차즈케로 마무리합니다. 취급점마다 1,500엔 균일입니다. 다른 취급점으로 비빈야, 갤러리 고다마, 미나토노에키 메이쓰가 있습니다.",
    price: "가쓰오 아부리 重 1,500엔", hours: "11:00~14:00, 17:00~21:00 / 수 휴무",
    days: { "12/29": "unknown", "12/30": "closed", "12/31": "unknown", "1/1": "unknown", "1/2": "unknown" },
    daysNote: "수 정기휴일 기준 12/30 휴무. 나머지 연말 공지 없음.",
    parking: "30대", stay: 60, reserve: "", phone: "0987-22-3478",
    tip: "시내에서 차로 약 40분(루루부 기재).", conf: "secondary", pick: 2,
    src: [
      { t: "루루부 기사", u: "https://rurubu.jp/andmore/article/23198" },
      { t: "루루부 스팟", u: "https://rurubu.jp/andmore/spot/80041414" }
    ]
  },
  {
    id: "04-obiten-gura", name: "오비텐구라", ja: "おび天蔵", en: "Obiten Gura",
    cat: "cafe", area: "nichinan", lat: 31.6268, lng: 131.3521, coordOk: true,
    why: "오비텐(생선 으깬 살 튀김)을 사 먹는 오비 성하마을의 가게.",
    story: "오비텐은 생선 으깬 살과 두부에 된장·흑설탕으로 맛을 내 나뭇잎 모양으로 튀긴 것입니다. 오비텐구라는 그 오비텐을 파는 가게입니다. 휴무는 부정기로 기재되고, Retty는 9~17시·무휴로 어긋납니다.",
    price: "미확인", hours: "9:30~16:00(매점 17:00) / 부정기 휴무",
    days: { "12/29": "unknown", "12/30": "unknown", "12/31": "unknown", "1/1": "unknown", "1/2": "unknown" },
    daysNote: "부정기 휴무. Retty는 9~17시·무휴로 출처에 따라 다름. 연말 미확인.",
    parking: "10대 무료", stay: 30, reserve: "", phone: "0987-25-5717",
    tip: "출처에 따라 휴무·시간이 다름.", conf: "low", pick: 1,
    src: [
      { t: "루루부", u: "https://rurubu.jp/andmore/spot/80041413" },
      { t: "Retty", u: "https://retty.me/restaurant/100000850641/" }
    ]
  }
]);

window.NOTES = (window.NOTES || []).concat([
  {
    id: "04-chicken-nanban", group: "food", title: "치킨난반 — 원형 대 타르타르 버전",
    html: "<p>튀긴 닭을 달콤새콤한 식초 소스(난반즈)에 담그는 미야자키의 대표 음식입니다. 발상은 두 갈래로 소개됩니다. 노베오카의 양식당 ‘런던’이 1955년 직원 식사로 시작했다는 설명이 있습니다.</p><p>소스에 담그기만 한 원형은 노베오카 ‘나오짱’ 스타일로 남았고, 타르타르소스를 얹은 지금의 모습을 만들어 유명하게 한 곳은 미야자키시의 ‘오구라 본점’이라는 정리가 일반적입니다.</p><p>두 가게의 정확한 선후는 이번 조사에서 확인하지 못했습니다. ‘누가 진짜 원조’라고 단정하지 말고 ‘원형(나오짱) 대 타르타르 버전(오구라)’으로 소개하는 편이 안전합니다. 오구라의 창업은 1956년이라는 설명이 많지만 1964년이라고 쓴 글도 있어 출처끼리 어긋납니다.</p><ul><li><a href='https://www.tsunagujapan.com/ko/miyazaki-chicken-nanban-restaurant-top3/' target='_blank'>츠나구 재팬 치킨난반 3선</a></li></ul>"
  },
  {
    id: "04-jidori", group: "food", title: "지도리(지돗코) 숯불구이",
    html: "<p>‘미야자키 지돗코(地頭鶏)’는 에도시대 기리시마 부근 닭을 시마즈 번주에게 바친 계통에서 유래한다고 합니다. 1943년 국가 천연기념물로 지정됐고, 1985년 브랜드 개발을 시작해 2014년 ‘미야자키 지돗코’ 이름으로 유통을 시작했습니다. 조합이 인증한 농가만 사육합니다.</p><p>숯불에 직접 구워 겉이 검게 그을린 모습 때문에 ‘구로야키’라 부른다는 설명은 이번 조사에서 근거를 찾지 못했습니다(미확인).</p><p>미야자키규도 같은 지역 대표 식재료로, 철판구이·야키니쿠 가게 예로 다치바나도리 ‘미야치쿠 APAS’(런치 1,500엔~, 디너 4,000엔~, 부정기 휴무)가 소개됩니다. 연말 영업은 미확인입니다.</p><ul><li><a href='https://www.japan.travel/en/gastronomy/article-king-of-the-free-range/' target='_blank'>Japan Travel — 지돗코</a></li></ul>"
  },
  {
    id: "04-kamaage-udon", group: "food", title: "가마아게 우동 — 밤 우동 문화",
    html: "<p>삶은 면을 물에 헹구지 않고 솥에서 바로 건져 따뜻한 육수·쯔유에 찍어 먹는 우동입니다. 시게노이는 낮에 열지만, 오다마키와 도가쿠시는 밤 7시부터 새벽까지 여는 ‘술 마신 뒤 마무리 우동’ 가게입니다.</p><p>시게노이에서는 다 먹은 뒤 우동 삶은 물을 쯔유에 부어 마시는 것이 먹는 법으로 소개됩니다. 영어 여행 글은 아침 6시부터 여는 우동집도 많다고 하지만, 아침 우동 가게의 이름과 시간은 확인하지 못했습니다.</p><ul><li><a href='https://tabelog.com/matome/13869/' target='_blank'>타베로그 가마아게 우동 9선</a></li><li><a href='https://www.mapple.net/article/18638/' target='_blank'>마플 미야자키 그루메</a></li></ul>"
  },
  {
    id: "04-hiyajiru", group: "food", title: "히야지루 — 여름 음식이라 겨울엔 확인",
    html: "<p>시원한 된장국에 오이·두부·얼음을 넣은 여름 음식입니다. 바쁜 농가에서 빨리 먹으려고 시작됐다고 전해지며, 가마쿠라 시대부터라는 설명이 있습니다.</p><p>파는 가게로 마에하마의 경양식당 ‘아카즈킨’이 소개됩니다. 군케이에도 히야지루 메뉴가 있습니다. 겨울에도 메뉴에 있는지는 확인하지 못했습니다.</p>"
  },
  {
    id: "04-lettuce-maki", group: "food", title: "레터스마키 — 잇페이 원조",
    html: "<p>1966년 창업한 잇페이의 초대 주인이, 기존 스시에 없는 새 맛을 찾다 완성한 것이 레터스마키입니다. 새우와 양상추, 매일 아침 만드는 레몬풍 마요네즈를 김으로 만 것입니다.</p><p>작곡가인 친구의 채소 편식을 고치려고 만들었다는 일화가 전합니다. 마트·편의점의 ‘샐러드 마키’와 해외 롤의 원형이라고 소개됩니다.</p><ul><li><a href='https://www.ippeihonpo.com/' target='_blank'>잇페이 공식</a></li></ul>"
  },
  {
    id: "04-karamen", group: "food", title: "가라멘 — 노베오카 마스모토에서",
    html: "<p>가라멘은 노베오카의 마스모토가 발상지로 소개됩니다. 밀가루와 메밀가루로 만든 곤약 같은 면에 0~30배 매운맛을 고르고, 남은 국물에 밥을 넣어 먹습니다. 마스모토 본점은 1986년 개업이라는 소개가 있습니다.</p><p>여러 점포가 본점을 자처하며, 공식 사이트상 본점은 노베오카 本町1-1-11이라고 타베로그에 적혀 있습니다. 미야자키시에서는 중앙도리점이 밤 7시부터 새벽까지 엽니다. 12/31·1/1·1/2 영업은 아래 연말연시 글을 보세요.</p>"
  },
  {
    id: "04-ramen-nikumaki", group: "food", title: "미야자키 라멘과 니쿠마키 오니기리",
    html: "<p>미야자키 라멘은 돈코쓰 베이스의 흰 국물로, 담백한 것부터 진한 것까지 폭이 넓다고 소개됩니다. 야타이보네 본점(도매시장 안, 700엔~, 토·일·공휴일 휴무, 카드 불가)과 사토이모(수요일 휴무)가 목록에 있습니다.</p><p>니쿠마키 오니기리는 ‘니쿠마키 본포 이치방가이점’이 있다는 것만 목록에서 확인했고, 가격·시간·연말은 확인하지 못했습니다.</p>"
  },
  {
    id: "04-katsuo-nichinan", group: "food", title: "니치난 가다랑어와 오비텐",
    html: "<p>니치난은 잇폰즈리 가다랑어 수확 일본 1위라고 소개됩니다. 가쓰오 아부리 重은 각 가게 1,500엔 균일이고, 소스에 담근 가쓰오와 쌀, 구운 가쓰오를 올린 뒤 토병 국물을 부어 오차즈케로 마무리합니다. 취급점은 ‘우나기 료리 다이세이’, 비빈야, 갤러리 고다마, 미나토노에키 메이쓰입니다.</p><p>역 구내의 ‘호노오노마이 라쿠이’는 짚불구이 가다랑어 타타키를 냅니다. ‘가쓰오 메시’ 전문 가게는 이번 조사에서 근거를 못 찾았습니다.</p><p>오비텐은 생선 으깬 살과 두부에 된장·흑설탕으로 맛을 내 나뭇잎 모양으로 튀긴 것으로, 오비의 ‘오비텐구라’에서 팝니다.</p>"
  },
  {
    id: "04-cheese-manju", group: "food", title: "치즈만주 — 원조가 여럿",
    html: "<p>치즈만주는 ‘원조’를 말하는 곳이 복수입니다. 고바야시시의 후게쓰도는 1962년 개업해 ‘원조 치즈만주’를 1983년부터 약 3년 개발했다고 하고, 같은 고바야시시의 남국옥도 원조로 소개됩니다.</p><p>시내의 ‘와라베’는 1984년 창업해 전국에 퍼뜨린 가게로 소개됩니다. 단일 발상지는 확정하지 못했습니다. 아오시마에는 ‘오카시노 야고로 아오시마점’이 있어 치즈만주 130엔에 팝니다.</p><p>비슷한 선물로 ‘난자코랴 다이후쿠’(오카시노 히다카 본점)가 소개됩니다.</p><ul><li><a href='https://tabelog.com/matome/27386/' target='_blank'>타베로그 치즈만주 모음</a></li></ul>"
  },
  {
    id: "04-shochu-beer-coffee", group: "food", title: "소주·크래프트 맥주·커피",
    html: "<p>구로키 본텐(다카나베초)의 소주 ‘햐쿠넨노코도쿠’는 군케이 가쿠시구라에서 마실 수 있습니다. 견학 안내는 공식 사이트에 없고 공지는 페이스북으로만 올리며, 견학·연말 휴무는 확인하지 못했습니다.</p><p>기리시마 주조의 ‘기리시마 팩토리 가든’은 견학이 무료이고 시음이 있습니다. 12/30~1/1은 전관 휴업, 1/2~1/3 재개입니다.</p><p>히데지 맥주(노베오카)는 라거·페일에일·다크라거·화이트 바이젠이 있고, 직판 숍은 12/30까지 쉬지 않고 영업합니다. 커피는 코이시로 커피와 가라지 커피가 스페셜티로 소개됩니다.</p><p>이세에비, 망고, 휴가나쓰, 긴칸 같은 특산품은 이번 조사에서 가게·이야기·가격 근거를 찾지 못했습니다(추가 조사 필요).</p>"
  },
  {
    id: "04-nishitachi", group: "food", title: "니시타치(西橘通) 걷는 요령",
    html: "<p>미야자키 최대 환락가로, 서타치바나도리를 중심으로 주오도리·에비스도리·다카마쓰도리·니시긴자도리가 붙어 있어 걸어서 가게를 돌기 쉽습니다. 역에서 도보 약 13분입니다. 음식점 수는 약 1,000/1,100/1,200/1,500곳으로 출처마다 다릅니다.</p><p>혼자 걷는 요령은 카운터석이 있는 가게, 붐비기 전 일찍, 사진 메뉴가 있는 곳, 밝은 큰길 위주, 오토시·자릿세 먼저 확인, 작은 가게는 현금입니다.</p><p>연말연시 니시타치 영업 현황은 근거를 찾지 못했습니다.</p><ul><li><a href='https://www.jeepe.jp/ja/articles/nishitachi-night-guide-1967' target='_blank'>니시타치 야간 가이드</a></li><li><a href='https://kanko-miyazaki.jp/en/sightseeing/1235' target='_blank'>미야자키 관광 Nishitachi</a></li></ul>"
  },
  {
    id: "04-newyear-eating", group: "newyear", title: "연말연시에 먹을 곳 찾는 요령",
    html: "<p>요일: 12/29 화, 12/30 수, 12/31 목, 1/1 금(공휴일), 1/2 토. 공식 공지로 확인된 곳은 아래뿐이고, 나머지는 정기휴일 기준 판정이거나 미확인이니 가기 전날 전화·구글맵으로 확인하세요.</p><table><tr><th>가게</th><th>공지 내용</th></tr><tr><td>군케이 가쿠시구라·에키마에점</td><td>12/29~1/3 쉬지 않고 영업. 1/2·1/3은 생 메뉴(회·타타키류) 중단, 가열 메뉴는 정상. 1/4~6 휴업</td></tr><tr><td>마스모토 중앙도리점</td><td>12/31 19:00~24:00, 1/1·1/2 통상 영업</td></tr><tr><td>마스모토 노베오카 본점</td><td>12/31 11:00~15:00, 1/1·1/2 통상 영업</td></tr><tr><td>히데지 맥주 직판</td><td>12/30까지 쉬지 않고 영업, 12/31 이후 공지 없음</td></tr><tr><td>기리시마 팩토리 가든</td><td>12/30~1/1 전관 휴업, 1/2~1/3 견학 재개</td></tr></table><p>정기휴일로 판정한 곳은 오구라 본점·란만(화·수 휴), 잇페이(12/29 화 휴, 1/1 휴무 기재), 시게노이(12/30~1/7 휴무 기재), 도가쿠시(1/1 공휴일 휴무), 우미노이에·사토이모·다이세이(수 휴)입니다.</p><p>12/31 밤은 군케이 두 곳(예약 권장)과 마스모토 중앙도리점(24시까지)이 공식으로 열려 있습니다. 12/30~1/1은 기리시마 팩토리 가든이 쉬고 히데지 직판도 12/30까지라 양조장 일정은 이 날짜를 피해야 합니다.</p><p>도시코시 소바·오조니를 먹을 구체적인 가게는 찾지 못했고, 마스모토 같은 체인은 연말 단축 영업입니다. 이온몰 미야자키는 연말연시 영업시간을 공식에서 못 찾았고(마스모토 이온몰점은 12/31 ~20:00, 1/1 10~22시), 아뮤플라자는 ‘연말연시는 영업시간이 바뀔 수 있음’이라고만 안내합니다.</p><ul><li><a href='https://www.gunkei.jp/2026/12/16/%e5%b9%b4%e6%9c%ab%e5%b9%b4%e5%a7%8b%e5%96%b6%e6%a5%ad%e3%81%ae%e3%81%8a%e7%9f%a5%e3%82%89%e3%81%9b-5/' target='_blank'>군케이 공지</a></li><li><a href='https://www.karamenya-masumoto.com/news/nenmatsunenshi/' target='_blank'>마스모토 공지</a></li></ul>"
  },
  {
    id: "04-links", group: "link", title: "먹거리 참고 자료",
    html: "<p>한국어</p><ul><li><a href='https://www.tsunagujapan.com/ko/miyazaki-chicken-nanban-restaurant-top3/' target='_blank'>미야자키 먹방 맛집 BEST3 (치킨난반·오구라·아카즈킨·잇페이)</a></li><li><a href='https://www.gltjp.com/ko/article/item/21330/' target='_blank'>가라멘·해산물·미야자키규 맛집 9선 (가격·시간 포함)</a></li><li><a href='https://brunch.co.kr/@travie/1928' target='_blank'>현지인이 알려준 카페·디저트 4곳</a></li></ul><p>영어</p><ul><li><a href='https://www.japan.travel/en/gastronomy/article-king-of-the-free-range/' target='_blank'>Japan Travel — 지돗코와 군케이</a></li><li><a href='https://kanko-miyazaki.jp/en/sightseeing/1235' target='_blank'>Nishitachi</a></li></ul><p>일본어</p><ul><li><a href='https://tabelog.com/matome/26371/' target='_blank'>타베로그 치킨난반 10선</a></li><li><a href='https://tabelog.com/matome/13869/' target='_blank'>타베로그 가마아게 우동 9선</a></li><li><a href='https://tabelog.com/matome/32721/' target='_blank'>타베로그 택시기사 추천 8선</a></li><li><a href='https://www.mapple.net/article/18638/' target='_blank'>마플 미야자키 그루메</a></li><li><a href='https://www.walkerplus.com/article/1095447/' target='_blank'>월커플러스 커피 연재 1</a></li><li><a href='https://www.walkerplus.com/article/1281871/2.html' target='_blank'>월커플러스 커피 연재 2</a></li><li><a href='https://www.jeepe.jp/ja/articles/nishitachi-night-guide-1967' target='_blank'>니시타치 야간 가이드</a></li></ul><p>원본 조사에서 본문을 읽지 못한 자료(트립스토어 가이드, 관광 한국어 맛집 PDF, 트립닷컴, byFood)는 목록에서 뺐습니다.</p>"
  }
]);
