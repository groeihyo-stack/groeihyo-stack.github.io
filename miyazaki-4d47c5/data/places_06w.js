// 06w 일하기 좋은 곳(노트북 작업) — 조사/06w_일하기_좋은_곳.md
// 작성 기준일 2026-12-29. 확인 못 한 것은 미확인·unknown. 숙소 이름은 쓰지 않음.
(function () {
  var D = function (a, b, c, d, e) { return { "12/29": a, "12/30": b, "12/31": c, "1/1": d, "1/2": e }; };

  window.PLACES = (window.PLACES || []).concat([
    // ───────── 아오시마·가에다 ─────────
    {
      id: "06w-picnic-club-cowork", name: "아오시마 피크닉 클럽 코워킹 라운지(베이커리 병설)", ja: "AOSHIMA PICNIC CLUB コワーキングラウンジ", en: "Aoshima Picnic Club Co-working Lounge",
      cat: "work", area: "aoshima", lat: 31.8096, lng: 131.4560, coordOk: true,
      why: "12/29~30 거점 바로 옆(가에다). 360㎡ 넓은 라운지에 와이파이·콘센트, 바다가 보이는 2층. 평일 9~18시.",
      story: "어린이나라(こどものくに) 클럽하우스 2층에 2024년 2월 문을 연 코워킹 겸 베이커리입니다. 아오시마의 바다와 공원의 자연을 내려다보며 일하거나 책을 읽는 곳으로 소개됩니다. 병설 베이커리에서는 갓 구운 도넛과 샌드위치, 바리스타가 내린 커피를 팝니다.",
      price: "1일 1,650엔~(드링크 1잔 포함, 2024년 오픈 기사) / 예약 사이트 표기 1일 2,420엔 — 어긋남. 현장·전화 확인",
      hours: "평일 9:00~18:00(예약 사이트는 9:00~15:00 이용 표기도 있음) / 수요일 정기휴일(2024년 기사)",
      days: D("unknown", "unknown", "unknown", "unknown", "unknown"),
      daysNote: "연말연시 공지는 찾지 못함. 수요일 휴무라면 12/30(수)은 쉼. 12/29~1/2 모두 050-3690-9137에 전화로 확인.",
      parking: "역 앞 유료 주차장 24시간 500엔(예약 사이트 안내로는 스태프에게 말하면 300엔 할인). 같은 사이트의 설명에는 '주차장 무료'라는 문장도 있어 어긋남",
      stay: 180, reserve: "예약 불필요로 안내됨(예약 사이트에서도 가능)", phone: "050-3690-9137",
      tip: "와이파이·콘센트 있음(예약 사이트 설명). 다만 2025-01 후기에 '와이파이가 너무 느려 일이 안 됐다'가 있음 — 영상회의는 핫스팟 준비. 좌석 간 개방형(개인실 없음)이라 통화는 눈치. 같은 건물 2층 브런치 식당(04-picnic-club)과 이웃.",
      conf: "secondary", pick: 2,
      work: { wifi: "있음", power: "있음", quiet: "보통" },
      src: [
        { t: "예약 사이트 인스타베이스(설비·가격·후기)", u: "https://www.instabase.jp/space/1679057352" },
        { t: "트래블보이스 오픈 기사(2024-02, 주소·시간·휴일·가격)", u: "https://www.travelvoice.jp/workation/?p=9061" }
      ]
    },
    {
      id: "06w-aoshima-books-pineapple", name: "아오시마 북스 앤 파인애플(북카페)", ja: "AOSHIMA BOOKS & PINEAPPLE", en: "Aoshima Books & Pineapple",
      cat: "work", area: "aoshima", lat: 31.8002, lng: 131.4682, coordOk: true,
      why: "아오시마역 바로 앞 책 1,000권 북카페. 와이파이·콘센트는 미확인, 15시까지라 오전 작업용.",
      story: "42년 된 파인애플 도매업체가 옛 파인애플 저장시설을 고쳐 2020년 6월 20일 연 북카페입니다. 미야자키를 주제로 고른 책 약 1,000권이 있고 가게의 책은 모두 읽을 수 있습니다. 생 파인애플을 눌러 짠 콜드프레스 주스와 뜨거운 파인애플 파이가 간판입니다.",
      price: "콜드프레스 주스 S 500엔~, 핫 파인애플 파이 800엔, 런치 플레이트 1,300엔(2020년 오픈 기사 기준)",
      hours: "9:30~15:00(토·일·공휴일 16:30) — 2020년 오픈 기사 기준, 현재와 다를 수 있음",
      days: D("unknown", "unknown", "unknown", "unknown", "unknown"),
      daysNote: "정기휴일·연말 공지 모두 못 찾음. 0985-71-0970 전화 확인.",
      parking: "", stay: 60, reserve: "", phone: "0985-71-0970",
      tip: "작업용이라기보다 책 읽으며 노트북을 잠깐 펴는 곳. 일찍 닫으니 오전에. 와이파이·콘센트는 직접 물어보기.",
      conf: "low", pick: 1,
      work: { wifi: "미확인", power: "미확인", quiet: "조용함" },
      src: [
        { t: "ひなた宮崎経済新聞 오픈 기사(2020-06)", u: "https://miyazaki.keizai.biz/headline/702" },
        { t: "타베로그", u: "https://tabelog.com/miyazaki/A4501/A450101/45010914/" }
      ]
    },
    {
      id: "06w-hawaiian-cafe-life", name: "하와이안 카페 Life(아오시마 참배길)", ja: "ハワイアンカフェ Life 青島", en: "Hawaiian Cafe Life",
      cat: "work", area: "aoshima", lat: 31.8011, lng: 131.4679, coordOk: false,
      why: "아오시마 참배길 입구 건물 2층. 와이파이·콘센트 있는 창가 1인석(2021 기사). 11~17시.",
      story: "2021년 10월 2일 아오시마 신사 참배길 입구의 건물 2층에 문을 연 하와이안 카페입니다. 인테리어는 거의 전부 직접 만들었고, 가게는 손님 회전율을 높이는 것을 일부러 노리지 않고 느긋하게 쉬게 하겠다고 밝혔습니다. 창가 1인석에서 노트북 작업이나 공부를 하는 손님이 있다고 소개됐습니다.",
      price: "카페 아란치아(오리지널 라떼) 600엔, 치킨 오버 라이스 1,000엔(2021 기사)",
      hours: "11:00~17:00 / 월·목·일 정기휴일(2021년 오픈 기사 기준 — 현재 미확인)",
      days: D("unknown", "unknown", "unknown", "unknown", "unknown"),
      daysNote: "기사는 2021년 것. 지금도 영업하는지부터 불확실하고 연말 공지는 없음. 기사 기준 정기휴일이면 12/31(목)은 쉬지만 근거가 오래돼 unknown으로 둠.",
      parking: "", stay: 90, reserve: "", phone: "",
      tip: "구글맵·인스타(@hawaiiancafe_life)에서 영업 여부를 먼저 확인. 좌표는 아오시마 2초메 동네 수준.",
      conf: "low", pick: 1,
      work: { wifi: "있음", power: "있음", quiet: "보통" },
      src: [
        { t: "ひなた宮崎経済新聞(2021-11)", u: "https://miyazaki.keizai.biz/headline/1141/" }
      ]
    },

    // ───────── 시내 남쪽(미나미미야자키·공항 쪽) ─────────
    {
      id: "06w-joyfull-tsunehisa", name: "조이풀 쓰네히사점(24시간)", ja: "ジョイフル 恒久店", en: "Joyfull Tsunehisa",
      cat: "work", area: "city", lat: 31.8852, lng: 131.4268, coordOk: false,
      why: "24시간 영업·무료 와이파이(공식 점포 페이지). 12/31~1/1 남쪽 거점에서 심야 작업용. 연말 변경 공지는 없음.",
      story: "",
      price: "드링크바 포함 메뉴 — 가격 미확인. 공식: 연말연시 런치타임 서비스가 12/26~1/5 중단(전 점포 공통 안내)",
      hours: "24시간(공식 점포 페이지)",
      days: D("unknown", "unknown", "unknown", "unknown", "unknown"),
      daysNote: "공식 점포 페이지에 '24시간'과 무료 와이파이가 적혀 있고 12/29 기준 이 점포의 '연말 영업시간 변경' 공지는 없음. 다만 '연중무휴' 표기가 없어 영업은 미확인 — 0985-54-2020.",
      parking: "있음(공식)", stay: 120, reserve: "", phone: "0985-54-2020",
      tip: "콘센트는 미확인(자리에 따라 다름). 새벽엔 조용하지만 통화는 주변 눈치. 같은 24시간 점포: 미야자키점(06w-joyfull-miyazaki).",
      conf: "secondary", pick: 2,
      work: { wifi: "있음", power: "미확인", quiet: "보통" },
      src: [
        { t: "조이풀 공식 점포 페이지(쓰네히사점)", u: "https://www.joyfull.co.jp/shop/89" },
        { t: "조이풀 점포 공지 목록", u: "https://www.joyfull.co.jp/shopnews" }
      ]
    },
    {
      id: "06w-starbucks-akae", name: "스타벅스 미야자키 아카에점", ja: "スターバックス コーヒー 宮崎赤江店", en: "Starbucks Miyazaki Akae",
      cat: "work", area: "city", lat: 31.8818, lng: 131.4262, coordOk: false,
      why: "미나미미야자키·공항 쪽 군더더기 없는 작업 카페. 와이파이·콘센트 있음(블로그), 8~24시, 평일 한산.",
      story: "",
      price: "음료 1잔 — 가격 미확인",
      hours: "8:00~24:00(2021년 블로그 기준) / 정기휴일 부정기",
      days: D("unknown", "unknown", "unknown", "unknown", "unknown"),
      daysNote: "연말 공지 못 찾음. 0985-63-3172.",
      parking: "있음(블로그)", stay: 120, reserve: "", phone: "0985-63-3172",
      tip: "천장이 높고 소파석 많음. 주말 낮이 조금 붐빔(블로그). 정보는 2021년 것이라 시간은 전화로 확인.",
      conf: "low", pick: 2,
      work: { wifi: "있음", power: "있음", quiet: "보통" },
      src: [
        { t: "タスク空間 미야자키시 전원·와이파이 카페 12곳(2021, 2023 갱신)", u: "https://www.mgff.jp/miyazakiship-supplycafe/" }
      ]
    },
    {
      id: "06w-komeda-tsunehisa", name: "코메다 커피 미야자키 쓰네히사점", ja: "コメダ珈琲店 宮崎恒久店", en: "Komeda Coffee Tsunehisa",
      cat: "work", area: "city", lat: 31.8923, lng: 131.4175, coordOk: false,
      why: "98석에 칸막이 소파석, 카운터 10석쯤에 콘센트(블로그). 7~23시, 휴일 없음(지도 사이트).",
      story: "",
      price: "음료 1잔 — 가격 미확인",
      hours: "7:00~23:00 / 휴무 없음(지도 사이트·블로그 표기)",
      days: D("unknown", "unknown", "unknown", "unknown", "unknown"),
      daysNote: "'휴무 없음' 표기는 일반 정기휴일 얘기라 연말은 미확인. 점포 공지 못 찾음 — 전화 확인 필요(번호 미확인).",
      parking: "있음", stay: 120, reserve: "", phone: "",
      tip: "각 자리가 칸막이라 옆자리 신경이 덜 쓰임. 콘센트는 주로 카운터석. 공식 점포 검색은 자바스크립트 화면이라 읽지 못함.",
      conf: "low", pick: 2,
      work: { wifi: "있음", power: "일부", quiet: "조용함" },
      src: [
        { t: "タスク空間 미야자키시 전원·와이파이 카페(2021)", u: "https://www.mgff.jp/miyazakiship-supplycafe/" },
        { t: "코메다 공식 점포 검색(Free Wi-Fi·전원 조건 있음)", u: "https://www.komeda.co.jp/shop/" }
      ]
    },

    // ───────── 시내 중심(미야자키역·다치바나도리) ─────────
    {
      id: "06w-aeon-mall-seats", name: "이온몰 미야자키(스타벅스·툴리스 입점, 연말 공식 영업 확인)", ja: "イオンモール宮崎", en: "AEON Mall Miyazaki",
      cat: "work", area: "city", lat: 31.9243, lng: 131.4524, coordOk: false,
      why: "연말연시 영업시간이 공식 공지로 확인된 몇 안 되는 곳. 12/29~1/2 전부 연다. 모 안 스타벅스(2F)·툴리스(1F)에서 작업.",
      story: "",
      price: "음료 1잔 — 가격 미확인",
      hours: "평소 전문점가 10:00~21:00, 레스토랑가 11:00~22:00. 12/31 전문점가 10~20시·레스토랑 11~20시, 1/1 전문점가 9~21시·레스토랑 10~22시",
      days: D("open", "open", "short", "open", "open"),
      daysNote: "몰 공식 공지(12/25 갱신): 12/30까지·1/2부터 통상영업, 12/31 단축, 1/1 9시 개장. 입점 카페(스타벅스·툴리스) 개별 시간·콘센트는 몰 공지에 없어 미확인('일부 다른 점포가 있다'고 명시).",
      parking: "대형 주차장 있음(몰, 요금·무료 여부 미확인)", stay: 150, reserve: "", phone: "",
      tip: "스타벅스 이온몰점(2F, 59석)·툴리스 이온몰점(1F, 58석)은 2021년 블로그에서 전원·와이파이 있음으로 소개됨 — 지금도 그런지는 미확인. 1/1은 '하쓰우리'로 매우 붐빌 가능성(05-aeon-mall-miyazaki 참고). 12/31·1/1은 미야코버스가 특별 다이아.",
      conf: "official", pick: 3,
      work: { wifi: "미확인", power: "미확인", quiet: "시끄러움" },
      src: [
        { t: "이온몰 미야자키 연말연시 영업시간 공지 2026~2027", u: "https://miyazaki.aeonmall.jp/news/mallnews/523fa709-261f-40ad-98e9-df147b2b1723" },
        { t: "이온몰 미야자키 공식(평소 시간)", u: "https://miyazaki.aeonmall.jp/" },
        { t: "タスク空間 카페 12곳(2021)", u: "https://www.mgff.jp/miyazakiship-supplycafe/" }
      ]
    },
    {
      id: "06w-atomica-miyazaki", name: "ATOMica 미야자키(코워킹)", ja: "ATOMica宮崎", en: "ATOMica Miyazaki",
      cat: "work", area: "city", lat: 31.9159, lng: 131.4229, coordOk: true,
      why: "시내 중심의 제대로 된 코워킹. 드롭인 1,100엔·전원·와이파이·무료 드링크·전화부스. 단 12/28~1/3은 드롭인 불가(공식).",
      story: "미야자키 시내 한가운데 미야자키 나나이로 동관 8층에 있는 코워킹으로, 좌석 약 100석에 소파·긴 책상·전화부스가 있고 상주 커뮤니티 매니저가 있습니다. 중고생 거점 행사도 여는 곳입니다.",
      price: "드롭인 1일 1,100엔(2027-02-01부터 1,540엔으로 인상 공지)",
      hours: "드롭인 10:00~22:00(신규 입관 18:00까지) 월~일",
      days: D("closed", "closed", "closed", "closed", "closed"),
      daysNote: "공식 공지(2026-11-28): 12/27(일)부터 드롭인 불가, 12/28~1/3은 스태프 부재·드롭인 불가, 1/4부터 통상. 월정액 회원만 이용 가능. 12/29~1/2 모두 드롭인 못 씀.",
      parking: "유료 주차장(공식 표기 미확인)", stay: 0, reserve: "", phone: "0985-72-8799",
      tip: "이번 여행(12/29~1/2)에는 쓸 수 없음. 드롭인은 1/4(월)부터 재개. 대신 연말 영업이 확인된 곳(이온몰 등)으로.",
      conf: "official", pick: 1,
      work: { wifi: "있음", power: "있음", quiet: "보통" },
      src: [
        { t: "ATOMica 미야자키 공식 — 연말연시 영업일 공지", u: "https://atomica-miyazaki.jp/news/q9g7y2pt" },
        { t: "ATOMica 미야자키 공식 — 요금·시간", u: "https://atomica-miyazaki.jp/office" }
      ]
    },
    {
      id: "06w-co-ba-wakakusa-hutte", name: "와카쿠사 휘테 & co-ba 미야자키", ja: "若草HUTTE & co-ba miyazaki", en: "Wakakusa HUTTE & co-ba Miyazaki",
      cat: "work", area: "city", lat: 31.9152, lng: 131.4241, coordOk: true,
      why: "1층 카페·바, 2층 코워킹(10~22시). 드롭인 6시간 1,500엔·콘센트·와이파이. 이야기 있는 곳이지만 연말 영업은 미확인.",
      story: "2017년 8월 문을 연, 미야자키 시내 첫 코워킹 중 하나입니다. 운영은 산림업을 하는 '산사(山師)' 형제들로, 산과 도시를 이어 새로운 일이 생기는 거점을 내세웁니다. 1층 카페에서는 미사토초 등 산간 지역의 가공품과 채소도 팝니다.",
      price: "드롭인 1일 1,500엔(10~22시 중 6시간) / 2시간 500엔 플랜도 있음",
      hours: "10:00~22:00(2층) / 월요일 휴무(미야자키시 관광사이트 표기). 공식 사이트는 휴일 미표기",
      days: D("unknown", "unknown", "unknown", "unknown", "unknown"),
      daysNote: "공식 사이트·관광사이트 어디에도 연말연시 공지 없음. 월요일 휴무 표기라 12/29~1/2 중 월요일은 없음. 0985-41-5359 전화 확인.",
      parking: "미확인", stay: 180, reserve: "입회 면담은 월정액용. 드롭인 방식은 현장 확인", phone: "0985-41-5359",
      tip: "카페 겸용이라 사람 소리가 있음. 3층은 24시간(회원용으로 추정, 미확인).",
      conf: "official", pick: 2,
      work: { wifi: "있음", power: "있음", quiet: "보통" },
      src: [
        { t: "co-ba 미야자키 공식(요금·설비·시간)", u: "https://co-ba.net/miyazaki/" },
        { t: "미야자키시 관광사이트(휴일 월요일)", u: "https://www.miyazaki-city.tourism.or.jp/spot/11593" }
      ]
    },
    {
      id: "06w-accea-cafe-miyazaki", name: "아크세아 카페 미야자키역점(전원 전석·개인 부스)", ja: "アクセアカフェ 宮崎駅店", en: "ACCEA CAFE Miyazaki Station",
      cat: "work", area: "city", lat: 31.9155, lng: 131.4319, coordOk: true,
      why: "역 직결 아뮤플라자 안, 전 좌석 전원·무료 와이파이·무료 음료. 12/29만 영업(8~20시), 12/30~1/3 휴무(공식).",
      story: "",
      price: "30분 360엔 / 3시간 패키지 1,800엔 / 9시간 3,500엔(앱 결제 시 각 220·1,100·2,750엔), 이후 15분 110엔. 부스 예약 별도 55엔/15분",
      hours: "평일 8:00~20:00, 토일공휴 9:00~19:00",
      days: D("open", "closed", "closed", "closed", "closed"),
      daysNote: "공식 점포 페이지의 연말연시 표: 12/28(월) 8~20시, 12/29(화) 8~20시, 12/30(수)~1/3(일) 휴무, 1/4(월) 8~20시 재개.",
      parking: "아뮤플라자 주차장(유료, 요금 미확인)", stay: 180, reserve: "앱(BizSPOT)으로 체크인, 개인 부스·회의실은 예약", phone: "0985-65-7990",
      tip: "통화·웹회의 OK(개인 부스 4개, 4인 회의실 1개). 12/29 낮에 시내에 있을 때만 쓸 수 있음(이 날 거점은 아오시마 쪽).",
      conf: "official", pick: 2,
      work: { wifi: "있음", power: "있음", quiet: "보통" },
      src: [
        { t: "아크세아 카페 미야자키역점 공식(연말연시 표 포함)", u: "https://cafe.accea.co.jp/map/miyazakieki.php" }
      ]
    },
    {
      id: "06w-amu-starbucks", name: "스타벅스 아뮤플라자 미야자키점(역 앞)", ja: "スターバックス アミュプラザみやざき店", en: "Starbucks Amu Plaza Miyazaki",
      cat: "work", area: "city", lat: 31.9150, lng: 131.4315, coordOk: true,
      why: "역 서쪽 출구 바로 앞 うみ館 1층. 시내 중심 거점에서 가장 가깝고 1/2(토) 초상(初商)부터 연다는 건물 공지가 있음.",
      story: "",
      price: "음료 1잔 — 가격 미확인",
      hours: "건물 평소 물판·카페 10:00~20:00(1층 일부 점포는 다를 수 있음) — 점포 개별 시간·콘센트 미확인",
      days: D("open", "open", "short", "unknown", "open"),
      daysNote: "건물 공식 공지(2026-12-10): 12/31 18:00 폐관(일부 점포 영업), 1/1 휴관(일부 점포 영업), 1/2 초상. 12/29·30은 변경 공지 없음. 스타벅스 개별 영업은 건물 공지에 없어 1/1은 unknown. 건물 0985-48-9872.",
      parking: "역 앞 주차장 있음(요금 미확인)", stay: 90, reserve: "", phone: "0985-48-9872",
      tip: "아뮤플라자 공중 와이파이는 1회 1시간·하루 3회 제한(소개 글). 매장 콘센트 좌석은 미확인. 작업은 12/29 아크세아 카페가 더 확실.",
      conf: "secondary", pick: 2,
      work: { wifi: "미확인", power: "미확인", quiet: "보통" },
      src: [
        { t: "아뮤플라자 미야자키 — 연말연시 영업 공지(그림 공지)", u: "https://www.amu-miyazaki.com/newsevent/detail/?cd=000521" },
        { t: "아뮤플라자 미야자키 — 영업시간", u: "https://www.amu-miyazaki.com/information/hours/" }
      ]
    },
    {
      id: "06w-komeda-tachibana", name: "코메다 커피 미야자키 다치바나도리점(호텔 1층)", ja: "コメダ珈琲店 宮崎橘通店", en: "Komeda Coffee Tachibana-dori",
      cat: "work", area: "city", lat: 31.9155, lng: 131.4233, coordOk: true,
      why: "다치바나도리 한가운데 50석. 전 좌석 콘센트(블로그 트윗), 7~23시.",
      story: "",
      price: "음료 1잔 — 가격 미확인",
      hours: "7:00~23:00(지도 사이트·블로그)",
      days: D("unknown", "unknown", "unknown", "unknown", "unknown"),
      daysNote: "연말 공지 못 찾음, 번호 미확인. 호텔 1층이라 공식 점포 검색 화면에서 확인 필요.",
      parking: "없음", stay: 90, reserve: "", phone: "",
      tip: "USB·콘센트 있다는 이용자 트윗(블로그 인용). 호텔 1층이라 숙박객 모닝 서비스와 겹칠 수 있음.",
      conf: "low", pick: 2,
      work: { wifi: "있음", power: "있음", quiet: "보통" },
      src: [
        { t: "タスク空間 미야자키시 전원·와이파이 카페(2021)", u: "https://www.mgff.jp/miyazakiship-supplycafe/" },
        { t: "코메다 공식 점포 검색", u: "https://www.komeda.co.jp/shop/" }
      ]
    },
    {
      id: "06w-sakura-bakery-kiten", name: "사쿠라 베이커리 & 커피(KITEN 1층)", ja: "SAKURA BAKERY & COFFEE 宮崎駅前", en: "Sakura Bakery & Coffee",
      cat: "work", area: "city", lat: 31.9160, lng: 131.4314, coordOk: true,
      why: "역 서쪽 3분. 카운터 16구 콘센트·와이파이(블로그), 7~19시 무휴로 표기.",
      story: "",
      price: "음료 1잔 — 가격 미확인",
      hours: "7:00~19:00 / 무휴(2021년 블로그 기준)",
      days: D("unknown", "unknown", "unknown", "unknown", "unknown"),
      daysNote: "무휴 표기는 블로그 것(2021)이라 연말은 미확인. 0985-71-0023.",
      parking: "없음", stay: 60, reserve: "", phone: "0985-71-0023",
      tip: "34석, 야구 선수 사인이 걸린 인기 가게라고 소개됨. 오래 앉기엔 좁을 수 있음. 정보가 오래돼 전화 확인.",
      conf: "low", pick: 2,
      work: { wifi: "있음", power: "있음", quiet: "보통" },
      src: [
        { t: "タスク空間 미야자키시 전원·와이파이 카페(2021)", u: "https://www.mgff.jp/miyazakiship-supplycafe/" }
      ]
    },
    {
      id: "06w-joyfull-miyazaki", name: "조이풀 미야자키점(24시간, 다치바나 동쪽)", ja: "ジョイフル 宮崎店", en: "Joyfull Miyazaki",
      cat: "work", area: "city", lat: 31.9227, lng: 131.4263, coordOk: true,
      why: "시내 중심의 24시간 패밀리 레스토랑, 무료 와이파이(공식). 1/2 밤 작업·야식 후보.",
      story: "",
      price: "드링크바 포함 메뉴 — 가격 미확인. 연말연시 런치타임 서비스 중단(12/26~1/5, 공식 안내)",
      hours: "24시간(공식 점포 페이지)",
      days: D("unknown", "unknown", "unknown", "unknown", "unknown"),
      daysNote: "공식 점포 페이지: 24시간·무료 와이파이, 12/29 기준 이 점포의 연말 시간 변경 공지 없음. 연중무휴 표기 없어 미확인 — 0985-29-6576.",
      parking: "있음(공식)", stay: 120, reserve: "", phone: "0985-29-6576",
      tip: "콘센트 미확인. 심야엔 조용하지만 단체 손님이 올 수 있음.",
      conf: "secondary", pick: 2,
      work: { wifi: "있음", power: "미확인", quiet: "보통" },
      src: [
        { t: "조이풀 공식 점포 페이지(미야자키점)", u: "https://www.joyfull.co.jp/shop/77" },
        { t: "조이풀 점포 공지 목록", u: "https://www.joyfull.co.jp/shopnews" }
      ]
    },
    {
      id: "06w-pref-library", name: "미야자키현립도서관(연말연시 장기 휴관)", ja: "宮崎県立図書館", en: "Miyazaki Prefectural Library",
      cat: "work", area: "city", lat: 31.9331, lng: 131.4170, coordOk: true,
      why: "조용한 공공 열람실이지만 12/28~2/8 휴관이라 이번 여행에선 못 씀(공식).",
      story: "",
      price: "열람 무료(일반적) — 미확인",
      hours: "휴관 기간 외 평소 시간 미확인",
      days: D("closed", "closed", "closed", "closed", "closed"),
      daysNote: "공식 사이트 공지(2026-12-04): 12/28~2/8 휴관.",
      parking: "미확인", stay: 0, reserve: "", phone: "0985-29-2911",
      tip: "쓸 수 없음. 시립도서관은 휴관일을 확인하지 못함.",
      conf: "official", pick: 1,
      work: { wifi: "미확인", power: "미확인", quiet: "조용함" },
      src: [
        { t: "미야자키현립도서관 공식(휴관 공지)", u: "https://www.lib.pref.miyazaki.lg.jp/" }
      ]
    },

    // ───────── 공항(1/3 출국 전) ─────────
    {
      id: "06w-airport-workspace", name: "미야자키 공항 — 3층 이트인 스페이스·텔레큐브(1인 부스)", ja: "宮崎ブーゲンビリア空港 イートインスペース・テレキューブ", en: "Miyazaki Airport eat-in space & Telecube",
      cat: "work", area: "city", lat: 31.8788, lng: 131.4488, coordOk: false,
      why: "1/3 렌터카 반납 뒤 비행 전. 3층 이트인 스페이스 6:30~20:30, 개인 부스 텔레큐브 7~21시(공식).",
      story: "",
      price: "텔레큐브: 평일 15분 330엔·주말 15분 220엔(2025-09 기준, 완전 예약제 앱) / 이트인은 무료 — 가격 미확인",
      hours: "이트인 스페이스 6:30~20:30 / 텔레큐브 7:00~21:00 / 비즈니스룸 천암호(8~21시, 30분 2,200엔, 8인용)",
      days: D("unknown", "unknown", "unknown", "unknown", "unknown"),
      daysNote: "공항 시설은 12/1 갱신 평소표만 있고 연말 별도 공지 없음. 12/29~1/2는 공항 방문 예정 없음. 1/3 출국일은 항공편 운항일이라 열릴 가능성이 높지만 확인은 못 함 — 공항 0985-51-5111.",
      parking: "공항 주차장(혼잡 주의)", stay: 60, reserve: "텔레큐브는 완전 예약제(telecube 사이트)", phone: "0985-51-5111",
      tip: "텔레큐브는 와이파이가 LTE 회선 베스트에포트라 중요한 회의엔 핫스팟 병행(예약 사이트 설명). 전원·USB 있음(예약 사이트). 이트인 스페이스의 콘센트는 미확인.",
      conf: "official", pick: 2,
      work: { wifi: "있음", power: "있음", quiet: "조용함" },
      src: [
        { t: "공항 — 館内店舗・施設の営業時間(2026-12-01 갱신)", u: "https://www.miyazaki-airport.co.jp/topics/airport/4022.html" },
        { t: "공항 — 개인형 워크스페이스(텔레큐브)", u: "https://www.miyazaki-airport.co.jp/shisetsu/private-workspace" },
        { t: "공항 — BusinessRoom 天岩戸", u: "https://www.miyazaki-airport.co.jp/shisetsu/businessroom_amanoiwato" }
      ]
    }
  ]);

  window.NOTES = (window.NOTES || []).concat([
    {
      id: "06w-howto", group: "link", title: "여행 중 일할 곳 고르는 법(거점별 추천·연말에 여는 곳)",
      html: "<p>연말연시라 코워킹이 거의 다 닫습니다. <b>공식 공지로 확인한 것</b>과 <b>확인하지 못한 것</b>을 나눠 적습니다(2026-12-29 기준).</p>" +
        "<table><tr><th>거점</th><th>1순위</th><th>2순위</th></tr>" +
        "<tr><td>아오시마·가에다(12/29~30)</td><td>아오시마 피크닉 클럽 코워킹(바로 옆, 단 연말 영업 전화 확인 필요)</td><td>아오시마 북스 앤 파인애플(오전, 15시 마감)</td></tr>" +
        "<tr><td>시내 남쪽(12/31~1/1)</td><td>이온몰 미야자키(공식: 12/31 10~20시, 1/1 9~21시)</td><td>조이풀 쓰네히사점(24시간·무료 와이파이, 연말 변경 공지 없음)</td></tr>" +
        "<tr><td>시내 중심(1/2)</td><td>이온몰 미야자키(1/2 통상영업)</td><td>아뮤플라자 스타벅스(건물 1/2 초상 공지) 또는 조이풀 미야자키점(24시간)</td></tr></table>" +
        "<p><b>연말에 확실히 여는 곳(공식 공지 확인):</b> 이온몰 미야자키(12/29~1/2 모두), 아크세아 카페 미야자키역점은 <b>12/29만</b>(8~20시). 아뮤플라자 건물은 12/31 18시 폐관·1/1 휴관·1/2 영업.</p>" +
        "<p><b>이번 여행에 못 쓰는 곳:</b> ATOMica 미야자키(12/28~1/3 드롭인 불가), 미야자키현립도서관(12/28~2/8 휴관), 아크세아 카페(12/30~1/3 휴무).</p>" +
        "<p>가기 전 전화: 피크닉 클럽 <a href=\"tel:05036909137\">050-3690-9137</a>, co-ba <a href=\"tel:0985415359\">0985-41-5359</a>. 자세한 근거는 조사/06w_일하기_좋은_곳.md.</p>"
    }
  ]);

  // 이미 사이트에 있는 장소 중 일하기에도 좋은 곳 표시
  window.WORKTAGS = (window.WORKTAGS || []).concat([
    { id: "04-koishiro-coffee", wifi: "있음", power: "있음", quiet: "미확인", note: "14석 작은 가게라 오래 앉기엔 좁음(2021 블로그·VOKKA 소개). 연말 영업은 인스타로 확인." }
  ]);
})();
