// 조사 파일들을 합친 뒤의 정리: 겹치는 장소 합치기(추천의 말은 남는 쪽으로 옮김), 좌표 바로잡기, 추천 강도 맞추기.
(function () {
  var P = window.PLACES || [], V = window.VOICES || [];
  // 지우는 id → 남기는 id ("" 이면 그냥 지움)
  var merge = {
    "02-kisakihama": "01-kisakihama",
    "02-saitobaru": "03-saitobaru-kofun",
    "03-ogura-chicken-nanban": "",
    "04-kirishima-factory-garden": "03-kirishima-factory-garden",
    "05-kirishima-factory-garden": "03-kirishima-factory-garden",
    "05-hamaguri-goishi": "03-hamaguri-goishi",
    "05-takachiho-kagura-show": "03-takachiho-kagura",
    "05-aya-craft-weaving": "03-aya-craft-castle",
    "05-fishermans-spa": "01-fishermans-spa",
    "05-aoshima-sup": "01-surfcity",
    "05-gas-ikumenomori": "",
    "05-aeon-mall-miyazaki": "06w-aeon-mall-seats",
    "06b-rossa-baisenjo": "06a-rossa-roastery",
    "06b-melby": "06a-kissa-melvy",
    "06e-m145": "06a-kuro-kamaage",
    "06e-kurobe": "06a-kurobei-gyoza",
    "06e-m096": "06b-bondelis",
    "06e-ramen-yo": "06b-ramen-yo",
    "06d-ramenman": "06b-ramenman",
    "06e-ramenman": "06b-ramenman",
    "06e-eiyoken": "06b-eiyoken",
    "06d-norikichi": "06b-norikichi",
    "06d-maruman-yakitori": "06b-maruman-honten",
    "06e-marumanhonten": "06b-maruman-honten",
    "06e-torinosato": "06b-torinosato",
    "06e-takasago": "06b-takasago-oden",
    "06e-m015": "06b-midorimatsu-bakery",
    "06e-akazukin": "06b-akazukin",
    "06d-taikai": "06e-taikai",
    "06c-iwami": "06b-iwami-aoshima",
    "06e-m082": "06b-hyakusho-udon"
  };
  var set = {
    "05-sunkumar-onsen":      { lat: 31.7862, lng: 131.4875, coordOk: true },
    "05-gokurakuyu-miyazaki": { lat: 31.9194, lng: 131.4265, coordOk: true },
    "06w-aeon-mall-seats":    { lat: 31.9226, lng: 131.4559, coordOk: true },
    "05-shionomori-somemono": { lat: 31.7018, lng: 131.4593, coordOk: true },
    "03-kirishima-factory-garden": {
      days: { "12/29": "open", "12/30": "closed", "12/31": "closed", "1/1": "closed", "1/2": "open" },
      daysNote: "공식 공지: 12/30~1/1 전관 휴업. 12/29와 1/2~3은 자유 견학 10:00~16:30(가이드 견학은 예약)."
    },
    "03-mimitsu": { pick: 2 },
    "03-saitobaru-kofun": { pick: 2 },
    // 영어권·일본 여행자 후기 6건 중 5건이 시큰둥해 '꼭 갈 곳'에서 내림
    "02-sun-messe": { pick: 2 }
  };
  var byId = {}, i, p;
  for (i = 0; i < P.length; i++) byId[P[i].id] = P[i];
  // 합쳐지는 쪽의 추천 강도가 더 높으면 남는 쪽에 물려줌
  for (var from in merge) {
    var to = merge[from];
    if (to && byId[from] && byId[to] && (byId[from].pick || 0) > (byId[to].pick || 0)) byId[to].pick = byId[from].pick;
  }
  var out = [];
  for (i = 0; i < P.length; i++) {
    p = P[i];
    if (Object.prototype.hasOwnProperty.call(merge, p.id)) continue;
    var s = set[p.id];
    if (s) for (var k in s) p[k] = s[k];
    // 공개 사이트라 거점 위치를 좁히는 표현은 뭉갠다.
    ["why", "story", "tip", "price", "hours", "daysNote"].forEach(function (f) {
      if (p[f]) p[f] = p[f]
        .replace(/거점에서 도보 [0-9~]+분(이라|,)?/g, "아오시마 쪽 거점에서 아주 가까워")
        .replace(/숙소 (바로 )?(옆|앞|근처)/g, "거점 근처")
        .replace(/거점 바로 (옆|앞)(\([^)]*\))?/g, "거점 근처")
        .replace(/거점에서 (도보|걸어서) ?[0-9~]+분/g, "거점에서 가까움");
    });
    if (s && s.coordOk && p.tip) p.tip = p.tip.replace(/[^.。]*(근사|어림|대신)[^.。]*[.。]?\s*/g, "").trim();
    out.push(p);
  }
  window.PLACES = out;
  // 추천의 말을 남는 장소로 옮김
  var vout = [];
  for (i = 0; i < V.length; i++) {
    var v = V[i];
    if (Object.prototype.hasOwnProperty.call(merge, v.id)) {
      if (!merge[v.id]) continue;
      v.id = merge[v.id];
    }
    vout.push(v);
  }
  window.VOICES = vout;
})();
