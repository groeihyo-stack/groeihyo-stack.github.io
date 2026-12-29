// 2차 조사 06d — 영어권 여행자·거주 외국인·일본 다른 지역 여행자·서퍼의 추천과 리뷰 (조사/06d_영어권_일본여행자_서퍼.md)
// who: en(영어권) | jp(일본 다른 지역 여행자·서퍼) | local(미야자키 현지 서퍼·택시 기사·현지인 말을 옮긴 글)
window.VOICES = (window.VOICES || []).concat([
  // ───────── 선메세 니치난: 한 곳에서 6명 중 5명이 시큰둥 ─────────
  {
    id: "02-sun-messe", who: "en", by: "japan-guide 이용자 여행기(니치난 해안 하루 코스)",
    say: "입장 700엔에 이스터섬 모아이 복제품과 현대미술이 있는 '묘한' 곳이라고 적었다. 같은 날 본 오비 성하마을이 훨씬 더 기억에 남았다고 했다.",
    quote: "the odd Sun Messe Nichinan", tone: "mixed", date: "2017-02",
    t: "japan-guide 여행기 Nichinan Coast", u: "https://www.japan-guide.com/community/mfedley/report-2897"
  },
  {
    id: "02-sun-messe", who: "jp", by: "미야자키를 친구들과 여행한 일본 다른 지역 블로거(note)",
    say: "미야자키 여행에서 가장 웃은 곳이라고 했고, 나중에 현지인에게 말하니 웃으며 '거긴 실망하죠?'라고 했다고 전한다.",
    quote: "あそこはがっかりするでしょ？", tone: "mixed", date: "2024-07",
    t: "note 「宮崎にはなにもないのか？」", u: "https://note.com/megaya/n/n5bb555fca7da"
  },
  {
    id: "02-sun-messe", who: "en", by: "가고시마 거주 영어 포럼 이용자(japan-guide 포럼, 4일 일정 조언)",
    say: "솔직히 선메세는 권하지 않는다며, 그 시간에 우도 신궁이나 아오시마에 쓰라고 조언했다.",
    quote: "I wouldn't recommend Sun Messe", tone: "bad", date: "2026-08",
    t: "japan-guide 포럼 Cape Toi+Takachiho", u: "https://japan-guide.com/forum/quereadisplay.html?0+186353="
  },
  {
    id: "02-sun-messe", who: "en", by: "가을 규슈 로드트립 영어 블로거",
    say: "홋카이도에서 비슷한 모아이를 이미 봤고 거기는 무료였기에, 돈 내고 볼 이유가 없다며 지나쳤다.",
    quote: "it made no sense to pay money", tone: "bad", date: "2024-11",
    t: "igoiseeishoot: Nichinan Coast and Udo Shrine", u: "https://igoiseeishoot.blogspot.com/2025/01/the-nichinan-coast-and-udo-shrine.html"
  },
  {
    id: "02-sun-messe", who: "jp", by: "차박 여행한 일본 다른 지역 블로거(note)",
    say: "입장료 1,000엔이 싸지 않아서 기대를 크게 하고 가면 '이게 뭐야, 별거 없네'가 될 수 있다고 미리 경고했다.",
    quote: "なんこれ、しょぼ", tone: "mixed", date: "2024-08",
    t: "note 宮崎★車中泊の旅", u: "https://note.com/kirindayo3/n/n570c82444526"
  },
  {
    id: "02-sun-messe", who: "jp", by: "12월 초 다녀온 일본 다른 지역 블로거(note)",
    say: "입지가 훌륭하다며, 일본에 모아이를 세울 거면 여기뿐이라고 했다. 바다와 하늘 색에 감동했다. 이 조사에서 선메세를 칭찬한 유일한 글이다.",
    quote: "日本にモアイ像立てるならここしかない", tone: "good", date: "2025-12",
    t: "note 神話の生まれる場所・宮崎県旅行記", u: "https://note.com/buttonchirari/n/n3b4f64115f39"
  },

  // ───────── 우도 신궁 ─────────
  {
    id: "02-udo-jingu", who: "jp", by: "미야자키 여행기를 쓴 일본 다른 지역 블로거(note)",
    say: "미야자키 관광지 중 가장 추천이라고 했다. 바다 쪽과 동굴 안 신사가 신비롭고, 예전 자전거 일본 일주 때도 왔던 곳이라 감회가 깊었다.",
    quote: "宮崎の観光地で一番おすすめ", tone: "must", date: "2024-07",
    t: "note 「宮崎にはなにもないのか？」", u: "https://note.com/megaya/n/n5bb555fca7da"
  },
  {
    id: "02-udo-jingu", who: "en", by: "미야자키에서 렌터카로 하루 돈 영어 블로거",
    say: "절벽 위 동굴 신사를 '미야자키에 오면 반드시 와야 할 곳'이라고 불렀다. 길이 좁아 비켜 주며 운전해야 했다고 적었다.",
    quote: "an absolute must for all visitors to Miyazaki", tone: "must", date: "2024-11",
    t: "igoiseeishoot: Nichinan Coast and Udo Shrine", u: "https://igoiseeishoot.blogspot.com/2025/01/the-nichinan-coast-and-udo-shrine.html"
  },
  {
    id: "02-udo-jingu", who: "en", by: "아오시마에서 케이프 토이까지 렌터카로 달린 영어 블로거",
    say: "사람이 많고 유명해도 눈이 즐거워 충분히 갈 만하다고 했다. 다만 주차장이 좁아 렌터카 운전이 불안한 사람은 자리가 날 때까지 도로에서 기다려야 한다고 경고했다.",
    quote: "well worth the visit", tone: "good", date: "2018-08",
    t: "city-cost: Driving the Southern Miyazaki Coast", u: "https://www.city-cost.com/blogs/Tomuu/w5jLr-living_miyazaki_shi_miyazaki"
  },
  {
    id: "02-udo-jingu", who: "jp", by: "차박으로 선메세를 거쳐 온 일본 다른 지역 블로거(note)",
    say: "주차장이 두 곳인데 먼 쪽에 세웠다가 터널과 계단을 땀 흘리며 걷고 지쳤다고 후회했다. 어느 주차장인지 미리 알아 두라는 취지다.",
    quote: "我々は失敗しました", tone: "good", date: "2024-08",
    t: "note 宮崎★車中泊の旅", u: "https://note.com/kirindayo3/n/n570c82444526"
  },
  {
    id: "02-udo-jingu", who: "en", by: "겨울 연말 미야자키를 여행한 영어 블로거",
    say: "절벽 위 동굴 신사가 '말 그대로 아름답다'고 했고, 운타마(점토 공) 던지기를 5개 100엔에 해 봤다. 연말 일정에서 오비는 성터를 많이 봐서 건너뛰고 케이프 토이로 직행했다.",
    quote: "throwing clay pebbles", tone: "good", date: "2019-01",
    t: "nafkamina: Kyushu Miyazaki to Oita", u: "https://nafkamina.wordpress.com/2019/01/06/kyushu-miyzaki-to-oita/"
  },

  // ───────── 오비 ─────────
  {
    id: "02-obi", who: "en", by: "미야자키에서 3일을 보낸 japan-guide 영어 여행자",
    say: "니치난 해안 하루를 즐겼지만, 다음에 간 오비 성하마을의 기억이 그날 본 것들을 쉽게 눌렀다고 썼다.",
    quote: "easily outshone what I saw here today", tone: "good", date: "2017-02",
    t: "japan-guide 여행기 Nichinan Coast", u: "https://www.japan-guide.com/community/mfedley/report-2897"
  },
  {
    id: "02-obi", who: "en", by: "아오시마~케이프 토이를 달린 영어 블로거",
    say: "오봉 첫 토요일인데도 교토 같은 인파가 없다고 좋아했다. 다만 큰길 식당 대부분이 닫혀 있거나 비어 있었다고도 적었다.",
    quote: "devoid of the Kyoto crowds", tone: "mixed", date: "2018-08",
    t: "city-cost: Driving the Southern Miyazaki Coast", u: "https://www.city-cost.com/blogs/Tomuu/w5jLr-living_miyazaki_shi_miyazaki"
  },
  {
    id: "02-obi", who: "en", by: "가고시마 거주 영어 포럼 이용자",
    say: "관광 과밀이 닿지 않은 다카야마 같은 곳이라며 오비에서 하룻밤 묵는 코스를 권했다. 고민가 숙소는 비싸다고도 했다.",
    quote: "hasn't been spoiled by mass tourism", tone: "good", date: "2026-08",
    t: "japan-guide 포럼 Cape Toi+Takachiho", u: "https://japan-guide.com/forum/quereadisplay.html?0+186353="
  },
  {
    id: "02-obi", who: "jp", by: "2월에 즉흥으로 하루 돈 일본 다른 지역 대학원생(note)",
    say: "기대 이상으로 재미있었다고 했다. 사람은 적고 국도변에 주차장이 보이지 않아 그냥 지나칠 뻔했으며, 유료 시설 통합권을 사면 싸다고 안내받았다.",
    quote: "想像以上に楽しい", tone: "good", date: "2026-02",
    t: "note 思い付き宮崎旅行記（宮崎・飫肥・関之尾滝）", u: "https://note.com/yutyan_innovate/n/n9706080003d2"
  },

  // ───────── 도이미사키(케이프 토이) ─────────
  {
    id: "02-toimisaki", who: "en", by: "아오시마~케이프 토이를 달린 영어 블로거",
    say: "미야자키 여행의 하이라이트 중 하나라고 했다. 풀 덮인 언덕과 바닷바람, 번호표가 붙은 반야생 말이 있고, 말이 렌터카 앞길을 막기도 했다. 입장 400엔, 차가 꼭 필요하다.",
    quote: "One of the highlights of the Miyazaki trip", tone: "must", date: "2018-08",
    t: "city-cost: Driving the Southern Miyazaki Coast", u: "https://www.city-cost.com/blogs/Tomuu/w5jLr-living_miyazaki_shi_miyazaki"
  },
  {
    id: "02-toimisaki", who: "en", by: "규슈 남부 일주 영어 여행자(japan-guide)",
    say: "숨 막히게 아름답고 말이 멋지다며 아주 추천했다. 시내에서 하루 코스로 우도·아오시마와 묶을 수 있다고 봤다. 입장 400엔.",
    quote: "I really, really recommend it", tone: "must", date: "2015-08",
    t: "japan-guide 여행기 Cape Toi", u: "https://www.japan-guide.com/community/scarreddragon/report-2298"
  },
  {
    id: "02-toimisaki", who: "en", by: "12월에 혼자 1박한 영어 블로거",
    say: "비바람이 심해 등대 내부가 안전 문제로 닫혀 있었고 안개 때문에 전망대도 소용없었다. 겨울에는 관리인이 말에게 먹이를 더 준다는 안내판이 있었고 말이 마른 편으로 보였다고 적었다.",
    quote: "access to the interior of Cape Toi Lighthouse was closed", tone: "mixed", date: "",
    t: "AdventurerAnne: Cape Toi", u: "https://adventureranne.com/blog/cape-toi-miyazaki"
  },
  {
    id: "02-toimisaki", who: "jp", by: "겨울에 혼자 버스로 들른 일본 다른 지역(나가사키 쪽) 4travel 여행자",
    say: "겨울에는 추위를 피해 숲속에 들어가는 말이 많아 만나는 말 수가 적다고 들었다. 그래도 길가 풀을 뜯는 말은 만났다.",
    quote: "出会える馬の数が少なめ", tone: "mixed", date: "2011-01",
    t: "4travel 冬の日南海岸 都井岬＆油津編", u: "https://4travel.jp/travelogue/10539050"
  },
  {
    id: "02-toimisaki", who: "jp", by: "겨울에 방문한 일본 다른 지역 4travel 쿠치코미 작성자",
    say: "겨울이라서인지 말이 생각만큼 없었다고 했다. 그래도 풍경은 아름다웠다고 한다.",
    quote: "馬は思ったほどいませんでした", tone: "mixed", date: "2016-02",
    t: "4travel 『冬はあまりいないのかな？』", u: "https://4travel.jp/dm_shisetsu_tips/12125147"
  },

  // ───────── 아오시마 신사·호리키리 ─────────
  {
    id: "02-aoshima-jinja", who: "jp", by: "12월 초 첫 미야자키 여행을 한 일본 다른 지역 블로거(note)",
    say: "신사 참배길이 갑자기 정글처럼 바뀌는 것에 놀랐다. 북반구 최북단 아열대 식물 군락이라는 걸 나중에 알았고, 오래전부터 성지였을 만하다고 했다.",
    quote: "亜熱帯ムード！", tone: "good", date: "2025-12",
    t: "note 神話の生まれる場所・宮崎県旅行記", u: "https://note.com/buttonchirari/n/n3b4f64115f39"
  },
  {
    id: "02-aoshima-jinja", who: "jp", by: "친구들과 여행한 일본 다른 지역 블로거(note)",
    say: "신사의 운점(오미쿠지)이 종류가 많고 결과가 너무 어려워서 친구들이 배를 잡고 웃었다고 한다. 가볍게 웃고 즐기는 곳으로 적었다.",
    quote: "おみくじの結果が世界一難しい", tone: "good", date: "2024-07",
    t: "note 「宮崎にはなにもないのか？」", u: "https://note.com/megaya/n/n5bb555fca7da"
  },
  {
    id: "02-aoshima-jinja", who: "jp", by: "부부 여행 일본 블로거(하테나)",
    say: "도깨비 빨래판은 썰물 때만 보이니 시간을 맞추지 않으면 아깝다고 했다. 썰물 30분 전쯤에는 바위 위에 서서 걸을 수 있었다.",
    quote: "干潮時間の約３０分前", tone: "good", date: "2019-10",
    t: "하테나 青島・鬼の洗濯岩を歩く", u: "https://daigoro3388.hatenablog.com/entry/2019/10/17/093514"
  },
  {
    id: "02-aoshima-jinja", who: "en", by: "니치난 해안 하루 코스 영어 여행자(japan-guide)",
    say: "신사 앞에서 주차비를 받으러 부르는 사람들은 지나치고 미야코 보태닉 가든 쪽 무료 자리를 먼저 살피라고 조언했다.",
    quote: "skip the many people asking for you to pay for parking", tone: "good", date: "2017-02",
    t: "japan-guide 여행기 Nichinan Coast", u: "https://www.japan-guide.com/community/mfedley/report-2897"
  },
  {
    id: "02-aoshima-jinja", who: "jp", by: "차박 여행한 일본 다른 지역 블로거(note)",
    say: "섬을 한 바퀴 도는 데 15분쯤이라 산책하며 사진 찍기 좋았다고 했다. 주변 주차장에 세우고 걸으라는 조언이다.",
    quote: "徒歩で１周１５分くらい", tone: "good", date: "2024-08",
    t: "note 宮崎★車中泊の旅", u: "https://note.com/kirindayo3/n/n570c82444526"
  },
  {
    id: "02-aoshima-botanic", who: "jp", by: "4travel 렌터카 여행자(2022년 6월 여행)",
    say: "신사 입구 쪽 유료 주차장(500엔 안팎) 대신 보태닉 가든 안쪽 무료 주차장에 세웠고 입장도 주차도 무료였다. 돌아올 때 공원을 산책했다.",
    quote: "入場料も駐車料金も無料でした", tone: "good", date: "2022-06",
    t: "4travel 宮崎へマイル（1/3）都井岬", u: "https://4travel.jp/travelogue/11764652"
  },
  {
    id: "02-horikiri", who: "en", by: "아오시마~케이프 토이를 달린 영어 블로거",
    say: "호리키리 고개는 잠깐 서도 되지만, 이 구간엔 더 좋은 전망이 앞에 있다고 했다. 한편 길가 휴게소 피닉스는 '전망과 화장실' 때문에 들르라고 적었다.",
    quote: "far better views to be had", tone: "mixed", date: "2018-08",
    t: "city-cost: Driving the Southern Miyazaki Coast", u: "https://www.city-cost.com/blogs/Tomuu/w5jLr-living_miyazaki_shi_miyazaki"
  },
  {
    id: "02-horikiri", who: "jp", by: "친구들과 여행한 일본 다른 지역 블로거(note)",
    say: "안내 책자 사진이 예뻐서 기대하고 갔는데 흔한 지방 휴게소 같아 '이 정도인가' 싶었다고 한다. 미치노에키 피닉스에 대한 실망 평이다.",
    quote: "こんなものか", tone: "bad", date: "2024-07",
    t: "note 「宮崎にはなにもないのか？」", u: "https://note.com/megaya/n/n5bb555fca7da"
  },
  {
    id: "02-horikiri", who: "en", by: "가을 규슈 로드트립 영어 블로거",
    say: "호리키리 고개에서 도깨비 빨래판이 내려다보였지만, 경치 좋다는 옛 해안 도로는 막혀 있어 국도로 되돌아가야 했다.",
    quote: "The road down the pass was CLOSED!", tone: "mixed", date: "2024-11",
    t: "igoiseeishoot: Nichinan Coast and Udo Shrine", u: "https://igoiseeishoot.blogspot.com/2025/01/the-nichinan-coast-and-udo-shrine.html"
  },

  // ───────── 시내·니시타치·미야자키 신궁 ─────────
  {
    id: "02-miyazaki-jingu", who: "en", by: "12월 28일 연말에 미야자키 시내를 걸은 영어 블로거",
    say: "연말이라 신사 직원들이 다음 주 하쓰모데 노점을 세우는 중이었고, 참배객은 거의 없었다. 숲길이 조용했다고 적었다.",
    quote: "the shrine was almost empty", tone: "good", date: "2019-01",
    t: "nafkamina: Kyushu Miyazaki to Oita", u: "https://nafkamina.wordpress.com/2019/01/06/kyushu-miyzaki-to-oita/"
  },
  {
    id: "02-nishitachi", who: "jp", by: "차박으로 미야자키를 돈 일본 다른 지역 블로거(note)",
    say: "미야자키 시내 술집 거리 니시타치는 '꼭 가야 한다'고 적었다. 차로 가는 사람은 화장실 있는 주차장이 드물다고 덧붙였다.",
    quote: "行くべし！西橘通り", tone: "must", date: "2024-08",
    t: "note 宮崎★車中泊の旅", u: "https://note.com/kirindayo3/n/n570c82444526"
  },
  {
    id: "02-nishitachi", who: "en", by: "12월 말 미야자키 시내에 3박한 영어 블로거",
    say: "숙소가 타치바나도리 대로 가까이라 골목에 가게·식당·밤 가게가 몰려 있어 걷기에 좋았다. 칼바람이 매서웠다고도 적었다.",
    quote: "bitterly cold winds", tone: "good", date: "2019-01",
    t: "nafkamina: Kyushu Miyazaki to Oita", u: "https://nafkamina.wordpress.com/2019/01/06/kyushu-miyzaki-to-oita/"
  },
  {
    id: "01-aoshima-surf", who: "jp", by: "1월 20~24일 아오시마에 머문 일본 다른 지역 서프 트립 여행자(4travel)",
    say: "전반 며칠은 봄 같았지만 후반은 센 바람이 불어 전반에 '호수' 같던 바다가 풍파로 엉망이 됐다. 1월 21일 아침엔 강한 온쇼어에 물에 들어가고 싶어도 '나오면 손발이 마비될 것 같아' 패스했다.",
    quote: "ビュンビュンのオンショア", tone: "mixed", date: "2026-01",
    t: "4travel あけまして宮崎、青島から都城・延岡行ったり", u: "https://4travel.jp/travelogue/12030175"
  },

  // ───────── 북부·산간 ─────────
  {
    id: "03-takachiho-gorge", who: "en", by: "다카치호를 먼저 보고 미야자키를 알게 된 미국 여행 블로거",
    say: "협곡은 가장 유명한 명소지만 지리상 미야자키 시내보다 구마모토(아소)에 훨씬 가깝고, 미야자키현의 해안 로드트립이 더 '미야자키다운' 곳이라고 말한다.",
    quote: "closer to Kumamoto", tone: "good", date: "2022-10",
    t: "Japan Starts Here: Is Miyazaki worth visiting", u: "https://japanstartshere.com/2022/10/10/is-miyazaki-worth-visiting/"
  },
  {
    id: "03-takachiho-gorge", who: "jp", by: "친구를 만나러 온 일본 다른 지역 블로거(note)",
    say: "배를 타고 폭포를 가까이 보는 것도 즐거운 절경이라고 했다. 단점은 미야자키역에서 차로 3시간쯤 걸리는 점이다.",
    quote: "車で3時間くらいかかるのがネック", tone: "good", date: "2024-07",
    t: "note 「宮崎にはなにもないのか？」", u: "https://note.com/megaya/n/n5bb555fca7da"
  },
  {
    id: "03-takachiho-gorge", who: "jp", by: "11월 말 도쿄에서 온 일본 블로거(note)",
    say: "2주 전 보트 예약 경쟁에서 져서 산책로만 걸었다. 그래도 단풍 시기의 협곡을 즐겼고, 숙소 가는 길에 구글 지도 때문에 폭 좁은 산길로 들어가 식은땀을 흘렸다.",
    quote: "ボート予約争奪戦", tone: "mixed", date: "2025-11",
    t: "note 【宮崎旅行】ひむかのくにを旅してきた", u: "https://note.com/tomoyo_s/n/n5d0a2380c101"
  },
  {
    id: "03-takachiho-gorge", who: "jp", by: "겨울 다카치호에서 묵은 일본 다른 지역 연구자(하테나)",
    say: "2025년 2월 구마모토 공항에서 다카치호로 넘는 국도 265호 그늘이 얼어붙어 통행금지인 날도 있었다. 규슈는 렌터카에 스터드리스 타이어가 거의 없다고 경고했다. 눈은 다카모리~다카치호 경계까지였고 미야자키현 안에는 없었다.",
    quote: "スタッドレスタイヤ装着が極めて少ない九州では要注意", tone: "mixed", date: "2026-03",
    t: "U-runner's View 冬の高千穂は雰囲気も最高", u: "https://umerunner.hatenablog.com/entry/2026/03/31/235940"
  },
  {
    id: "03-takachiho-gorge", who: "en", by: "미야자키에서 아소까지 자전거를 탄 일본 거주 영어 기고자(Metropolis)",
    say: "12월 말 다카치호에서 아소로 넘는 길에서 진눈깨비와 눈을 만났고 칼데라 고갯길은 얼어 있었다. 공항에서 해안을 따라 북상한 며칠은 춥지만 대체로 건조했다고 한다.",
    quote: "snowflakes began drifting down through the mist", tone: "mixed", date: "2026-12",
    t: "Metropolis Japan: Winter Cycling Takachiho to Aso", u: "https://metropolisjapan.com/winter-cycling-japan-takachiho-aso/"
  },
  {
    id: "03-takachiho-gorge", who: "local", by: "4travel Q&A 답변자들(다카치호 단골 답변자와 미야자키시 거주자)",
    say: "겨울엔 스터드리스 달린 렌터카가 낫다고 답했다. 다카치호 읍내는 보통 타이어도 되지만 협곡처럼 언덕·강가는 눈이 조금만 있어도 미끄러울 수 있다고 했다. 2014년 2월엔 적설 35cm였다.",
    quote: "スタッドレス付きのレンタカーのほうがいい", tone: "mixed", date: "2014-02",
    t: "4travel 冬の高千穂峡観光の注意点(Q&A)", u: "https://4travel.jp/dm_shisetsu/10011977/qa/40575"
  },
  {
    id: "03-takachiho-gorge", who: "jp", by: "2월 겨울 다카치호에 1박한 일본 다른 지역 연구자(하테나)",
    say: "마나이 폭포가 햇빛 아래 믿기 힘든 푸른색이었다고 한다. 겨울 아침저녁은 영하라 다카치호 숙박은 따뜻하게 준비하라고 했다.",
    quote: "真名井の滝、青色神秘！", tone: "must", date: "2026-03",
    t: "U-runner's View 冬の高千穂は雰囲気も最高", u: "https://umerunner.hatenablog.com/entry/2026/03/31/235940"
  },
  {
    id: "03-takachiho-kagura", who: "en", by: "규슈 남부 일주 영어 여행자(japan-guide)",
    say: "다카치호 신사에서 매일 밤 가구라를 보여 준다. 33가지 춤 중 밤마다 4가지쯤을 추고 설명지를 나눠 준다. 그날은 아메노우즈메의 춤을 봤다.",
    quote: "each night about 4 are performed", tone: "good", date: "2015-08",
    t: "japan-guide 여행기 Takachiho", u: "https://www.japan-guide.com/community/scarreddragon/report-2297"
  },
  {
    id: "03-amanoiwato-shrine", who: "jp", by: "11월 말 도쿄에서 온 일본 블로거(note)",
    say: "천암호 신사는 사진 촬영이 안 돼 맞은편 바위만 참배했다. 이어 간 아마노야스카와라 동굴은 서늘하고 신성한 기운이 느껴졌다고 한다.",
    quote: "気が良く神聖な空間に感じました", tone: "good", date: "2025-11",
    t: "note 【宮崎旅行】ひむかのくにを旅してきた", u: "https://note.com/tomoyo_s/n/n5d0a2380c101"
  },
  {
    id: "03-mimitsu", who: "en", by: "연말연시 미야자키를 렌터카로 돈 영어 블로거",
    say: "12월 31일 이동 중 들렀는데, 거의 텅 빈 오래된 항구 마을 산책이 그날의 하이라이트였다고 한다. 사진에 새해 준비를 한 마을이 담겼다.",
    quote: "the highlight of this day", tone: "must", date: "2019-01",
    t: "nafkamina: Kyushu Miyazaki to Oita", u: "https://nafkamina.wordpress.com/2019/01/06/kyushu-miyzaki-to-oita/"
  },
  {
    id: "03-saitobaru-kofun", who: "en", by: "가고시마 거주 영어 포럼 이용자",
    say: "미야자키에서 개인적으로 좋아하는 곳으로 사이토바루 고분군을 꼽고, 박물관까지 가 보라고 권했다.",
    quote: "One of my personal favorites", tone: "good", date: "2026-08",
    t: "japan-guide 포럼 Cape Toi+Takachiho", u: "https://japan-guide.com/forum/quereadisplay.html?0+186353="
  },
  {
    id: "03-sekinoo-falls", who: "jp", by: "2월에 하루 즉흥 여행을 한 일본 다른 지역 대학원생(note)",
    say: "폭 약 40m, 낙차 18m의 넓은 폭포가 예상 밖의 규모라고 했다. 낙석으로 현재는 흔들다리 코스만 가능하다고 안내받았다.",
    quote: "予想外のスケール、関之尾滝", tone: "good", date: "2026-02",
    t: "note 思い付き宮崎旅行記（宮崎・飫肥・関之尾滝）", u: "https://note.com/yutyan_innovate/n/n9706080003d2"
  },
  {
    id: "03-cruz-sea", who: "local", by: "휴가시 서프 캠프(게스트하우스) 현지 운영자(note)",
    say: "휴가시 해안 코스에서 크루스의 바다는 잠깐 들르기 쉽고, 서핑 포인트가 아니라 전망대라고 안내한다. 바람 센 날엔 데크가 춥다.",
    quote: "クルスの海は短時間でも寄りやすい", tone: "good", date: "2026-09",
    t: "note 宮崎で有名な場所はどこ？(日向サーフキャンプ)", u: "https://note.com/hyugasurfcamp/n/n19cfdf85b34b"
  },
  {
    id: "03-umagase", who: "local", by: "휴가시 서프 캠프(게스트하우스) 현지 운영자(note)",
    say: "우마가세와 오미 신사는 같은 오후에 묶어 돌 수 있다고 했다. 서두르며 소화하기보다 한 곳에서 바람을 느끼며 서 있는 게 좋다고 적었다.",
    quote: "馬ヶ背と大御神社は同じ午後に回れる", tone: "good", date: "2026-09",
    t: "note 宮崎で有名な場所はどこ？(日向サーフキャンプ)", u: "https://note.com/hyugasurfcamp/n/n19cfdf85b34b"
  },

  // ───────── 서핑 ─────────
  {
    id: "01-kisakihama", who: "en", by: "웨일스 출신 서프 여행 작가(Surf Atlas)",
    say: "미야자키에서 가장 믿을 만한 포인트다. 겨울(11~2월)은 작고 깨끗한 북동 그라운드스웰이라 사람이 적고 물결이 유리처럼 잔잔한 날이 많고, 단점은 물이 차갑다는 것이다.",
    quote: "the most reliable surf spot in Miyazaki", tone: "good", date: "",
    t: "The Surf Atlas: Surfing in Miyazaki", u: "https://thesurfatlas.com/surfing-in-japan/surfing-in-miyazaki/"
  },
  {
    id: "01-kisakihama", who: "jp", by: "서핑 3년차 일본 다른 지역 부부 서퍼(note, 7월 트립)",
    say: "첫날 파도가 가슴 높이 세트라 초보인 자신에게는 너무 크고 빨라 거의 못 탔다. 주변이 다 잘 타서 위축됐지만 사흘째 파도가 줄자 큰 파도를 탔다.",
    quote: "初心者の私にはかなり大きくて", tone: "mixed", date: "2023-08",
    t: "note サーフィン3年目、夫婦で宮崎サーフトリップ", u: "https://note.com/ibuki555/n/nc794e235731b"
  },
  {
    id: "01-kisakihama", who: "jp", by: "후쿠오카 서퍼(규슈 연수 중 파도 찾아 이동, note)",
    say: "가고시마에 파도가 없어 미야자키로 와서 기사키하마를 먼저 본 뒤, 사람이 몰렸어도 더 들어가기 쉬워 보이는 아오시마를 골랐다.",
    quote: "こちらの方が入りやすそうだった", tone: "mixed", date: "2025-10",
    t: "note 2025.宮崎県青島サーフィン", u: "https://note.com/dolphinthrough/n/n24a9de760d6e"
  },
  {
    id: "01-kisakihama", who: "jp", by: "11월 초 치바에서 온 서핑 트립 블로거(아메블로)",
    say: "미야자키 첫 서핑에서 파도가 엉망이라 점수를 낮게 줬지만, 11월이어도 웻슈트로 여유 있게 들어갔다고 한다. 서핑 뒤 치킨난반을 먹는 루틴이 좋았다고 했다.",
    quote: "波は結構グシャ×2で全然まとまりがない感じ", tone: "mixed", date: "2025-10",
    t: "アメブロ 宮崎トリップ② 木崎浜", u: "https://ameblo.jp/hidepop519/entry-12951141246.html"
  },
  {
    id: "01-kisakihama", who: "local", by: "미야자키 출신 프로 서퍼(오랜 2개월 트립 뒤 귀향 기록, 2020)",
    say: "최근 미야자키에서 매너가 나쁜 방문 서퍼가 많아 문제가 된다. 주민에게 폐를 끼치면 서핑이 전면 금지될 포인트가 여럿이니 일반 상식·서핑 규칙·현지 규칙, 세 가지를 지켜 달라고 했다.",
    quote: "マナーの悪いビジターサーファーが多いため、問題になっています", tone: "mixed", date: "2020-12",
    t: "井上3兄妹のサーフィンライフ: 宮崎県サーフポイントガイド", u: "https://takainoue-surfer.com/2020/12/02/miyazaki-2/"
  },
  {
    id: "01-kisakihama", who: "jp", by: "기사키하마 주차·규칙을 안내한 일본 서핑 안내 사이트",
    say: "방문자에게 가장 먼저 바라는 건 웃으며 인사하기다. 길 주차 금지, 지정 칸에 주차, 쓰레기 가져가기, 주차장에서 큰 음악·밤 공회전 금지를 꼽았다.",
    quote: "笑顔であいさつ！", tone: "good", date: "2026-12",
    t: "positivedirection: 木崎浜 駐車場とエリア情報", u: "https://www.positivedirection.jp/511/"
  },
  {
    id: "01-kisakihama", who: "local", by: "도쿄에서 미야자키로 이주해 사업하는 서퍼(MYPACE OUTDOOR)",
    say: "겨울은 오프쇼어 바람으로 파도 면이 좋다. 다만 이주자와 서핑 여행객이 늘어 '시골 전세 서핑'을 기대하면 의외로 사람이 많다고 느낄 수 있다고 적었다.",
    quote: "冬はオフショアの影響で面が良い", tone: "good", date: "",
    t: "MYPACE OUTDOOR: 宮崎のサーフポイント13選", u: "https://mypace-outdoor.com/column/miyazaki-surfpoint/"
  },
  {
    id: "01-aoshima-surf", who: "jp", by: "오사카 서퍼(3월 첫 서핑 트립, note)",
    say: "롱보드 대여로 탄 아오시마는 초보에게 맞는 작은 파도였다. 3월인데 2mm 웻슈트로 충분할 만큼 물이 따뜻했다고 한다. 가게 직원은 남쪽으로 갈수록 파도가 커진다고 알려 줬다.",
    quote: "波は初心者向けの小さめサイズ", tone: "good", date: "2026-04",
    t: "note 〖宮崎〗ひとりサーフトリップ！", u: "https://note.com/mkfji/n/n655516f1ae53"
  },
  {
    id: "01-aoshima-surf", who: "jp", by: "11월 말 도쿄에서 와 3일간 5회 강습을 받은 초보(note)",
    say: "바람이 센 날이 많고 팔 근육통이 심해 오후 강습 하나는 취소했다. 하지만 렌털 웻슈트를 입으면 추워서 못 들어가는 일은 없었고, 흑조 영향으로 바다가 밖 공기보다 따뜻하게 느껴졌다.",
    quote: "寒くて海に入れないってことはなかったです", tone: "good", date: "2024-12",
    t: "note サーフィン初挑戦！ 宮崎に3日で5レッスン", u: "https://note.com/mayumitravellabo/n/n0bd32f9b138b"
  },
  {
    id: "01-surfcity", who: "jp", by: "오사카 서퍼(3월 첫 서핑 트립, note)",
    say: "옛 민가를 고친 서프숍이 해변 바로 앞이라 최고의 입지였다고 한다. 직원에게 포인트 특징과 주의점을 들을 겸 레슨·대여를 받았다.",
    quote: "古民家をリノベーションしたサーフショップ", tone: "good", date: "2026-04",
    t: "note 〖宮崎〗ひとりサーフトリップ！", u: "https://note.com/mkfji/n/n655516f1ae53"
  },
  {
    id: "01-ibii", who: "jp", by: "일본 다른 지역 부부 서퍼(note)",
    say: "이비이는 만으로 되어 있어 풍경이 정말 예쁘고 사람이 적어서 좋았다고 한다.",
    quote: "伊比井はすごくよかった！", tone: "good", date: "2023-08",
    t: "note サーフィン3年目、夫婦で宮崎サーフトリップ", u: "https://note.com/ibuki555/n/nc794e235731b"
  },
  {
    id: "01-ibii", who: "en", by: "웨일스 출신 서프 여행 작가(Surf Atlas)",
    say: "미야자키 최고의 초보 포인트라고 봤다. 다만 초보 강습이 몰려 있어 '날아다니는 보드'를 조심하는 느낌의 붐비는 라인업을 각오하라고 한다.",
    quote: "the best beginner spot in Miyazaki", tone: "good", date: "",
    t: "The Surf Atlas: Surfing in Miyazaki", u: "https://thesurfatlas.com/surfing-in-japan/surfing-in-miyazaki/"
  },
  {
    id: "01-uchiumi", who: "en", by: "웨일스 출신 서프 여행 작가(Surf Atlas)",
    say: "태풍 스웰에 살아나는 레프 브레이크로 가파르고 힘이 세져 어느 정도 경험이 필요하다고 못 박았다. 초보 두 사람이 들어갈 곳은 아니라는 뜻이다.",
    quote: "requires a decent level of experience", tone: "mixed", date: "",
    t: "The Surf Atlas: Surfing in Miyazaki", u: "https://thesurfatlas.com/surfing-in-japan/surfing-in-miyazaki/"
  },
  {
    id: "01-okuragahama", who: "local", by: "휴가시 서프 캠프(게스트하우스) 현지 운영자(note)",
    say: "휴가시를 대표하는 롱 비치다. 처음이라도 들르기 쉽지만, 파도가 작아 보여도 바람·조위·이안류는 다르니 입수 전 몇 분 바다를 먼저 보라고 안내한다.",
    quote: "お倉ヶ浜は初めてでも寄りやすい", tone: "good", date: "2026-09",
    t: "note 宮崎で有名な場所はどこ？(日向サーフキャンプ)", u: "https://note.com/hyugasurfcamp/n/n19cfdf85b34b"
  },
  {
    id: "01-kanegahama", who: "local", by: "휴가시 서프 캠프(게스트하우스) 현지 운영자(note)",
    say: "리프와 비치 브레이크가 함께 있어 조건에 따라 경험자가 파도를 보러 오는 곳이다. 처음 가볍게 들어가기보다 '보는 곳'과 '들어가는 곳'을 나눠 생각하라고 한다.",
    quote: "見る場所と入る場所を分けて考える", tone: "mixed", date: "2026-09",
    t: "note 宮崎で有名な場所はどこ？(日向サーフキャンプ)", u: "https://note.com/hyugasurfcamp/n/n19cfdf85b34b"
  },

  // ───────── 먹거리·기존 장소 ─────────
  {
    id: "04-aoshima-coffee", who: "jp", by: "7월 평일 서핑 트립을 한 일본 다른 지역 서퍼(note)",
    say: "평일이라 닫은 가게가 많고, 열어도 점심을 준비하지 않은 카페가 많아 곤란했다. 아오시마 커피도 평일엔 점심이 없어 포기했다.",
    quote: "平日はランチの用意なし", tone: "bad", date: "2023-08",
    t: "note サーフィン3年目、夫婦で宮崎サーフトリップ", u: "https://note.com/ibuki555/n/nc794e235731b"
  },
  {
    id: "04-ogura-honten", who: "jp", by: "2월 평일 저녁 즉흥 여행한 일본 다른 지역 대학원생(note)",
    say: "치킨난반 본가 오구라가 이틀 연속 쉬는 날이라 다른 가게에 갔다. 휴일을 모르고 가면 허탕을 칠 수 있다는 사례다.",
    quote: "おぐらというチキン南蛮の本家は今日も明日も休み", tone: "mixed", date: "2026-02",
    t: "note 思い付き宮崎旅行記", u: "https://note.com/yutyan_innovate/n/n9706080003d2"
  },
  {
    id: "04-clayton-house", who: "local", by: "미야자키 택시 기사의 말을 전한 타베로그 이용자(まとめ)",
    say: "'치킨난반은 어디가 좋아요?'라고 물었더니 택시 기사가 이곳 이름을 댔다고 한다. 그날 이후 다음 미야자키 방문 후보에 넣었다.",
    quote: "宮崎名物・チキン南蛮ならここ", tone: "good", date: "2026-09",
    t: "食べログまとめ タクシー運転手に聞いた地元グルメ8選", u: "https://tabelog.com/matome/32721/"
  },
  {
    id: "04-satoimo", who: "local", by: "미야자키 택시 기사의 말을 전한 타베로그 이용자(まとめ)",
    say: "'미야자키다운 라멘'을 물었더니 기사가 가장 먼저 댄 곳이다. 치킨난반만이 아닌 미야자키 라멘 문화를 보라는 취지다.",
    quote: "宮崎ラーメンを食べるなら「さといも」", tone: "good", date: "2026-09",
    t: "食べログまとめ タクシー運転手に聞いた地元グルメ8選", u: "https://tabelog.com/matome/32721/"
  },
  {
    id: "04-okuno-udon", who: "local", by: "미야자키 택시 기사와 음식 얘기를 나눈 타베로그 이용자(まとめ)",
    say: "기사에게 들은 동네 우동집이다. 화려한 향토 음식 말고 '현지인이 평소 먹는 것'을 한 끼 넣어 보라고 권한다.",
    quote: "地元の人が普段食べているものを食べる", tone: "good", date: "2026-09",
    t: "食べログまとめ タクシー運転手に聞いた地元グルメ8選", u: "https://tabelog.com/matome/32721/"
  },
  {
    id: "04-gunkei-kakushigura", who: "local", by: "미야자키 주민들에게 닭 숯불구이를 물은 타베로그 이용자(まとめ)",
    say: "'닭 숯불구이라면 어디?'라고 물었을 때 현지인이 알려 준 집이다. 타베로그 3.49(538명, 이 글에 표기된 수치).",
    quote: "鶏の炭火焼きなら？", tone: "good", date: "2026-09",
    t: "食べログまとめ Threadsで教えてもらった地元民おすすめ", u: "https://tabelog.com/matome/32728/"
  },
  {
    id: "04-shigenoi", who: "jp", by: "12월 5일 닷새 혼자 걷고 먹은 일본 다른 지역 블로거(note)",
    say: "가마아게 우동을 시게노이와 다른 한 집에서 두 번 먹었는데 둘 다 '엄청 맛있었다'고 한다.",
    quote: "めちゃくちゃ美味しかったです", tone: "good", date: "2025-12",
    t: "note 今朝、宮崎一人旅から帰ってきました", u: "https://note.com/gakuwariblog/n/ne6b445f28b56"
  },

  // ───────── 연말연시 ─────────
  {
    id: "05-aoshima-shrine-newyear", who: "jp", by: "연말연시 혼잡을 정리한 일본 여행 블로그",
    say: "새해에는 대체로 혼잡이 심하다. 정점은 1월 1일~3일 오전 10시~오후 3시이고, 전용 주차장이 없어 주변 유료 주차장이 만차가 되기 쉽다고 한다. 일반적인 안내에 가까운 글이다.",
    quote: "元日～3日の午前10時～午後3時", tone: "mixed", date: "2026-01",
    t: "banzokubiology 【青島】年末年始の混雑状況", u: "https://banzokubiology.com/aoshima-newyear-crowd-guide/"
  },
  {
    id: "05-udo-sunrise", who: "jp", by: "연말연시 혼잡을 정리한 일본 여행 블로그",
    say: "1월 1일 오전 8시~오후 5시가 가장 붐비고 주차 대기가 길다. 상대적으로 한산한 건 1월 1일 새벽 5~7시, 또는 12월 31일 밤 10시 무렵이라고 한다.",
    quote: "元日の早朝（午前5時〜7時）", tone: "mixed", date: "2026-01",
    t: "banzokubiology 【鵜戸神宮】年末年始の混雑", u: "https://banzokubiology.com/udo-newyear-congestion/"
  },

  // ───────── 새 장소(places_06d.js) ─────────
  {
    id: "06d-sairaiken", who: "jp", by: "다카치호 다녀오는 길에 들른 일본 다른 지역 블로거(note)",
    say: "치킨난반 가게들이 15시쯤 다 닫아 검색해 들어갔는데 대박이었다고 한다. 관광지가 아닌 동네에 있어서 현지인이 가는 라멘집 같고, 다시 가고 싶다고 했다.",
    quote: "これが大当たりだった", tone: "must", date: "2024-07",
    t: "note 「宮崎にはなにもないのか？」", u: "https://note.com/megaya/n/n5bb555fca7da"
  },
  {
    id: "06d-sairaiken", who: "local", by: "미야자키 현지인에게 먹을 곳을 물은 타베로그 이용자(Threads 취합)",
    say: "미야자키 시내를 넘어 북쪽 노베오카에서 이름이 올라온 라멘집이다. 이 글에 표기된 타베로그 점수는 3.54(290명), 정기 휴일은 수요일.",
    quote: "延岡から名前が挙がったラーメン店", tone: "good", date: "2026-09",
    t: "食べログまとめ Threadsで教えてもらった地元民おすすめ", u: "https://tabelog.com/matome/32728/"
  },
  {
    id: "06d-sairaiken", who: "jp", by: "1월 20일부터 5일간 혼자 머문 일본 다른 지역 4travel 여행자",
    say: "겨울 강풍으로 서핑이 안 되는 날 특급 열차로 아오시마에서 노베오카까지 나가 들렀다. 메뉴가 세 가지뿐인 가게이고 인기점일 것 같다고 적었다.",
    quote: "メニュー３つだけ", tone: "good", date: "2026-01",
    t: "4travel あけまして宮崎、青島から都城・延岡行ったり", u: "https://4travel.jp/travelogue/12030175"
  },
  {
    id: "06d-norikichi", who: "local", by: "미야자키 현지인에게 먹을 곳을 물은 타베로그 이용자(Threads 취합)",
    say: "공항 근처에서 이름이 오른 식당이다. 라멘뿐 아니라 가쓰동도 내는 식당 스타일이고 도착 첫 끼나 떠나기 직전 한 끼로 궁금하다고 했다. 이 글의 타베로그 점수 3.48(188명), 정기 휴일은 금요일.",
    quote: "宮崎空港の近くで名前が挙がったのが、のり吉ラーメン", tone: "good", date: "2026-09",
    t: "食べログまとめ Threadsで教えてもらった地元民おすすめ", u: "https://tabelog.com/matome/32728/"
  },
  {
    id: "06d-norikichi", who: "jp", by: "1월 20일부터 5일간 혼자 머문 일본 다른 지역 4travel 여행자",
    say: "같은 여행의 일정표에 올라 있는 가게다. 후기 본문이 짧아 평가보다 방문했다는 사실만 확인된다.",
    quote: "のり吉ラーメン", tone: "good", date: "2026-01",
    t: "4travel あけまして宮崎、青島から都城・延岡行ったり", u: "https://4travel.jp/travelogue/12030175"
  },
  {
    id: "06d-isoryori-onioogi", who: "jp", by: "11월 말 서핑 강습을 받은 일본 다른 지역 블로거(note)",
    say: "아오시마 산책 중 점심으로 갔다. 생선회와 향토 요리 '히야지루'를 미야자키다운 구성이라고 평했다.",
    quote: "宮崎らしいラインナップのお刺身と、郷土料理の冷や汁", tone: "good", date: "2024-12",
    t: "note サーフィン初挑戦！ 宮崎に3日で5レッスン", u: "https://note.com/mayumitravellabo/n/n0bd32f9b138b"
  },
  {
    id: "06d-maruman-yakitori", who: "jp", by: "친구들과 미야자키를 돈 일본 다른 지역 블로거(note)",
    say: "들어가면 숯불구이와 타타키를 얼마나 주문할지 먼저 묻는 특이한 가게다. 메뉴가 적고, 뼈 붙은 숯불구이는 처음이었는데 닭이 절품이고 싸다고 했다. 이 글이 인용한 타베로그 3.68.",
    quote: "鶏肉は絶品。そして安い。", tone: "must", date: "2024-07",
    t: "note 「宮崎にはなにもないのか？」", u: "https://note.com/megaya/n/n5bb555fca7da"
  },
  {
    id: "06d-miyachiku-oyodo", who: "jp", by: "택시 기사 추천으로 간 일본 다른 지역 블로거(note)",
    say: "점심 3,500엔대부터 코스, 눈앞에서 셰프가 구워 주고 대화도 즐거웠다. '미야자키 소고기는 여기면 틀림없다'고 했다. 다만 스테이크가 올라간 식빵을 디저트로 내는 의문의 문화가 있었다.",
    quote: "宮崎牛ならここで間違いなし", tone: "must", date: "2024-07",
    t: "note 「宮崎にはなにもないのか？」", u: "https://note.com/megaya/n/n5bb555fca7da"
  },
  {
    id: "06d-miyachiku-oyodo", who: "en", by: "가을 규슈 로드트립 영어 블로거(미야자키시 1박)",
    say: "미야자키에 와서 현지 소고기를 안 먹을 수 없다며 미야치쿠 철판구이를 갔다. 인기 있어서 미리 예약을 권했다.",
    quote: "advisable to make advance reservation", tone: "good", date: "2024-11",
    t: "igoiseeishoot: Trip Overview", u: "http://igoiseeishoot.blogspot.com/2025/02/trip-overview-8-days-autumn-road-trip.html"
  },
  {
    id: "06d-taikai", who: "en", by: "가을 규슈 로드트립 영어 블로거",
    say: "니치난에서 신선한 해산물을 먹으려고 이곳을 골랐다. 문 연 직후 도착했는데도 이미 대기 줄이 있었다. 영어 메뉴와 태블릿 주문, 해물 덮밥 세트 3,410엔, 가격은 적당했다.",
    quote: "highly recommended seafood restaurant", tone: "good", date: "2024-11",
    t: "igoiseeishoot: Nichinan Coast and Udo Shrine", u: "https://igoiseeishoot.blogspot.com/2025/01/the-nichinan-coast-and-udo-shrine.html"
  },
  {
    id: "06d-ramenman", who: "jp", by: "5일간 걷고 먹은 일본 다른 지역 혼자 여행자(note)",
    say: "아침 라멘으로 들른 가게다. 그날은 이 가게에서 시가이아와 미야자키 신궁을 거쳐 미야자키역까지 걸었다. 맛 평가 문장은 없고 방문 기록이다.",
    quote: "朝ラーで訪店した「拉麺男」", tone: "good", date: "2025-12",
    t: "note 今朝、宮崎一人旅から帰ってきました", u: "https://note.com/gakuwariblog/n/ne6b445f28b56"
  },
  {
    id: "06d-kitchou-udon", who: "jp", by: "1월 미야자키에서 혼자 머문 일본 다른 지역 4travel 여행자",
    say: "나쁘지 않은 저렴한 한 끼로 타누키 우동 400엔, 청고추가 맛있었다고 적었다.",
    quote: "たぬきうどん４００円", tone: "good", date: "2026-01",
    t: "4travel あけまして宮崎、青島から都城・延岡行ったり", u: "https://4travel.jp/travelogue/12030175"
  },
  {
    id: "06d-kitchou-udon", who: "local", by: "미야자키 현지인의 말을 전한 일본 다른 지역 블로거(note)",
    say: "아침 우동으로 먹었는데, 나중에 현지인이 '타지 사람이 만든 가게라 다른 가게가 낫다'고 해서 실망했다고 전한다. 현지 평가가 엇갈린다.",
    quote: "よそものが作った店だから他の店がいいよ", tone: "mixed", date: "2024-07",
    t: "note 「宮崎にはなにもないのか？」", u: "https://note.com/megaya/n/n5bb555fca7da"
  },
  {
    id: "06d-genki-desu", who: "jp", by: "3년간 출장·여행으로 다섯 번쯤 온 일본 다른 지역 블로거(note)",
    say: "미야자키 밤의 '전진 기지'로 매번 첫 잔을 하는 입식 술집이다. 현지 단골이 많은데 배타적 분위기가 전혀 없어 옆 손님과 자연스레 말을 나눈다고 한다.",
    quote: "排他的な雰囲気は微塵も無く", tone: "good", date: "2024-11",
    t: "note 宮崎市で外せない立ち飲み店／ニシタチ「元気です」", u: "https://note.com/n_kanno/n/nb78212d7de00"
  },
  {
    id: "06d-misaki-shrine", who: "en", by: "아오시마~케이프 토이를 달린 영어 블로거",
    say: "케이프 토이에서 가장 좋았던 곳이라고 했다. 절벽에 붙은 작은 신사를 야자수와 개울 옆에서 바라보는 곳으로, 잠시 혼자 차지할 가능성이 크다.",
    quote: "My favorite spot was Misaki Shrine", tone: "must", date: "2018-08",
    t: "city-cost: Driving the Southern Miyazaki Coast", u: "https://www.city-cost.com/blogs/Tomuu/w5jLr-living_miyazaki_shi_miyazaki"
  },
  {
    id: "06d-misaki-shrine", who: "en", by: "규슈 남부 일주 영어 여행자(japan-guide)",
    say: "산 위 신사는 낙석 때문에 올라갈 수 없고 전망대에서 볼 뿐이었다. 그래도 아름다운 곳이라고 평했다.",
    quote: "due to falling rocks", tone: "mixed", date: "2015-08",
    t: "japan-guide 여행기 Cape Toi", u: "https://www.japan-guide.com/community/scarreddragon/report-2298"
  },
  {
    id: "06d-misaki-shrine", who: "en", by: "12월에 비 오는 날 걸은 영어 블로거",
    say: "이끼 낀 돌길이 비에 미끄러웠고, 위쪽 신사로 가는 길은 안전상 막혀 있었다. 아래쪽 작은 참배소까지만 갈 수 있었다.",
    quote: "The path to the upper shrine was closed for safety reasons", tone: "mixed", date: "",
    t: "AdventurerAnne: Cape Toi", u: "https://adventureranne.com/blog/cape-toi-miyazaki"
  }
]);
