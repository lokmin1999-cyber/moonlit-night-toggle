(function () {
  var NS = "http://www.w3.org/2000/svg";
  var btn = document.getElementById("toggle");
  var orb = document.getElementById("orb");
  var status = document.getElementById("status");
  var body = document.body;

  // Stars (seeded so the sky looks the same each visit)
  var seed = 7;
  function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
  var stars = document.getElementById("stars");
  for (var i = 0; i < 38; i++) {
    var c = document.createElementNS(NS, "circle");
    c.setAttribute("cx", (rnd() * 400).toFixed(1));
    c.setAttribute("cy", (rnd() * 90).toFixed(1));
    c.setAttribute("r", (0.5 + rnd() * 1.1).toFixed(2));
    c.setAttribute("class", "star");
    c.style.animationDelay = (-rnd() * 3).toFixed(2) + "s";
    stars.appendChild(c);
  }

  // Pine forest
  var forest = document.getElementById("forest");
  var pines = [[262,104,24],[278,100,30],[294,96,36],[310,92,40],[326,94,36],[342,88,44],[358,92,38],[374,86,46],[390,90,40],
               [250,110,18],[236,114,14],[198,112,16],[184,116,22],[168,118,26],[152,122,20],[138,126,16]];
  pines.forEach(function (p) {
    var u = document.createElementNS(NS, "use");
    u.setAttribute("href", "#pine");
    u.setAttribute("x", p[0]); u.setAttribute("y", p[1] + (40 - p[2]) * 0.0);
    u.setAttribute("width", p[2] * 0.5); u.setAttribute("height", p[2]);
    u.setAttribute("y", 124 - p[2] + (p[1] > 100 ? 0 : -(124 - 100 - p[2] * 0)));
    forest.appendChild(u);
  });
  // normalise: sit every tree on the shoreline
  Array.prototype.forEach.call(forest.children, function (u, i) {
    var h = pines[i][2];
    u.setAttribute("y", (pines[i][1] + 22) - h + 18);
  });

  function setMode(night, animate) {
    body.setAttribute("data-mode", night ? "night" : "day");
    btn.setAttribute("aria-checked", String(night));
    btn.setAttribute("aria-label", night ? "Night mode" : "Day mode");
    status.textContent = night ? "Night mode on" : "Day mode on";
    try { localStorage.setItem("moonlit-mode", night ? "night" : "day"); } catch (e) {}
    if (animate) { pulse(); burst(night); }
  }

  function pulse() {
    var r = orb.querySelector(".ring");
    r.classList.remove("go"); void r.offsetWidth; r.classList.add("go");
  }

  function burst(night) {
    var box = orb.getBoundingClientRect();
    var cx = box.left + box.width / 2, cy = box.top + box.height / 2;
    for (var i = 0; i < 12; i++) {
      var p = document.createElement("span");
      var a = (Math.PI * 2 * i) / 12, d = 50 + Math.random() * 40;
      p.className = "particle";
      p.style.left = cx + "px"; p.style.top = cy + "px";
      p.style.background = night ? "#e4d8ff" : "#ffe38a";
      p.style.boxShadow = "0 0 8px " + (night ? "#b69cff" : "#ffb347");
      p.style.setProperty("--dx", Math.cos(a) * d + "px");
      p.style.setProperty("--dy", Math.sin(a) * d + "px");
      document.body.appendChild(p);
      setTimeout(function (el) { el.remove(); }, 850, p);
    }
  }

  btn.addEventListener("click", function () {
    setMode(btn.getAttribute("aria-checked") !== "true", true);
  });

  var saved = null;
  try { saved = localStorage.getItem("moonlit-mode"); } catch (e) {}
  setMode(saved !== "day", false);
})();
