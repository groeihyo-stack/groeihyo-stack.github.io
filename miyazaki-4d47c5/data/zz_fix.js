// 다섯 조사 파일을 합친 뒤의 정리: 겹치는 장소 빼기, 좌표 바로잡기, 추천 강도 맞추기.
(function () {
  var P = window.PLACES || [];
  var drop = {
    "02-kisakihama": 1,              // 01-kisakihama와 같은 곳
    "02-saitobaru": 1,               // 03-saitobaru-kofun과 같은 곳
    "03-ogura-chicken-nanban": 1,    // 좌표·가게 확인 안 됨 (노베오카 원조는 04의 나오짱)
    "04-kirishima-factory-garden": 1,// 03과 같은 곳
    "05-kirishima-factory-garden": 1,
    "05-hamaguri-goishi": 1,         // 03과 같은 곳
    "05-takachiho-kagura-show": 1,   // 03-takachiho-kagura와 같은 공연
    "05-aya-craft-weaving": 1,       // 03-aya-craft-castle과 같은 곳
    "05-fishermans-spa": 1,          // 01-fishermans-spa와 같은 곳
    "05-aoshima-sup": 1,             // 01-surfcity와 같은 가게
    "05-gas-ikumenomori": 1          // 주유소는 읽을거리(운전)에만
  };
  var set = {
    "05-sunkumar-onsen":      { lat: 31.7862, lng: 131.4875, coordOk: true },
    "05-gokurakuyu-miyazaki": { lat: 31.9194, lng: 131.4265, coordOk: true },
    "05-aeon-mall-miyazaki":  { lat: 31.9226, lng: 131.4559, coordOk: true },
    "05-shionomori-somemono": { lat: 31.7018, lng: 131.4593, coordOk: true },
    "03-kirishima-factory-garden": {
      days: { "12/29": "open", "12/30": "closed", "12/31": "closed", "1/1": "closed", "1/2": "open" },
      daysNote: "공식 공지: 12/30~1/1 전관 휴업. 12/29와 1/2~3은 자유 견학 10:00~16:30(가이드 견학은 예약)."
    },
    "03-mimitsu": { pick: 2 },
    "03-saitobaru-kofun": { pick: 2 }
  };
  var out = [];
  for (var i = 0; i < P.length; i++) {
    var p = P[i];
    if (drop[p.id]) continue;
    var s = set[p.id];
    if (s) for (var k in s) p[k] = s[k];
    // 공개 사이트라 거점 위치를 좁히는 표현은 뭉갠다.
    ["why", "story", "tip"].forEach(function (f) {
      if (p[f]) p[f] = p[f].replace(/거점에서 도보 [0-9~]+분(이라|,)?/g, "아오시마 쪽 거점에서 아주 가까워");
    });
    // 좌표를 고친 곳은 '근사값' 안내를 지운다.
    if (s && s.coordOk && p.tip) p.tip = p.tip.replace(/[^.。]*(근사|어림|대신)[^.。]*[.。]?\s*/g, "").trim();
    out.push(p);
  }
  window.PLACES = out;
})();
