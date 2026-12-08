$(document).ready(function () {
  for (let i = 1; i <= 7; i++) {
    let size = 20 + Math.random() * 12;
    $(".deco").append(`<img class="small-star extra x${i}" src="assets/ministar.svg" alt=""
                         style="width:${size}px; height:${size * 0.94}px; animation-delay:${-Math.random() * 2.6}s;">`);
  }

  let decoPortrait = [
    [".n5", 0.03, 0.03], [".n4", 0.88, 0.07], [".n2", 0.02, 0.42], [".n1", 0.90, 0.50], [".n3", 0.06, 0.88],
    [".s1", 0.24, 0.02], [".s2", 0.70, 0.01], [".s3", 0.95, 0.30],
    [".x1", 0.05, 0.25], [".x2", 0.93, 0.74], [".x3", 0.14, 0.67], [".x4", 0.46, 0.04],
    [".x5", 0.97, 0.90], [".x6", 0.30, 0.95], [".x7", 0.80, 0.97]
  ];

  function fitPoster() {
    let ww = $(window).width();
    let wh = $(window).height();

    if (wh <= ww) {
      $("body").removeClass("portrait");
      $(".poster").css({ width: 1920, height: 1080 });
      $(".scene, .info, .corner").css("transform", "none");
      $(".deco > *").css({ left: "", top: "" });

      let scale = Math.min(ww / 1920, wh / 1080);
      let left = (ww - 1920 * scale) / 2;
      let top = (wh - 1080 * scale) / 2;
      $(".poster").css("transform", "translate(" + left + "px, " + top + "px) scale(" + scale + ")");

    } else {
      $("body").addClass("portrait");
      let scale = ww / 1080;
      let H = wh / scale;
      $(".poster").css({ width: 1080, height: H });
      $(".poster").css("transform", "scale(" + scale + ")");

      let st = 0.977;
      let ts = 1.25;
      let TEXT_H = 490;
      let OVERLAP = 40;
      let need = 50 + TEXT_H * ts + 1080 * st - OVERLAP;
      if (need > H) {
        let k = (H + OVERLAP - 50) / (TEXT_H * ts + 1080 * st);
        st = st * k;
        ts = ts * k;
      }

      let sx = 1080 - 1920 * st;
      let sy = H - 1080 * st;
      $(".scene").css("transform", "translate(" + sx + "px, " + sy + "px) scale(" + st + ")");

      let space = sy + OVERLAP;
      let top = Math.max(50, (space - TEXT_H * ts) / 2);
      let ix = 540 - 412.5 * ts;
      let iy = top - 105 * ts;
      $(".info").css("transform", "translate(" + ix + "px, " + iy + "px) scale(" + ts + ")");

      $(".corner").css("transform", "translate(0px, " + (H - 1080) + "px)");

      let textL = ix + 92 * ts - 20, textR = ix + 732 * ts + 20;
      let textT = top - 20, textB = top + TEXT_H * ts + 20;
      for (let i = 0; i < decoPortrait.length; i++) {
        let el = $(decoPortrait[i][0]);
        let w = el.outerWidth(), h = el.outerHeight();
        let x = decoPortrait[i][1] * (1080 - w);
        let y = decoPortrait[i][2] * (sy - h);
        if (x + w > textL && x < textR && y + h > textT && y < textB) {
          if (x + w / 2 < 540) { x = Math.max(8, textL - w); } else { x = Math.min(1080 - w - 8, textR); }
        }
        el.css({ left: x, top: y });
      }
    }
  }
  fitPoster();
  $(window).on("resize", fitPoster);

  for (let i = 0; i < 180; i++) {
    let size = 1 + Math.random() * 1.6;
    let alpha = 0.2 + Math.random() * 0.6;
    $(".sky").append(`<div class="dust" style="left:${Math.random() * 100}%; top:${Math.random() * 100}%;
                        width:${size}px; height:${size}px; opacity:${alpha};"></div>`);
  }

  let rows = [
    [["num", 1], ["bulb", 1342, 84], ["bulb", 1472, 108], ["bulb", 1638, 50]],
    [["num", 2], ["bulb", 1073, 281], ["bulb", 1191, 254], ["bulb", 1325, 319],
     ["num", 3], ["bulb", 1498, 361],
     ["num", 4], ["bulb", 1706, 357], ["bulb", 1823, 216]],
    [["num", 5], ["bulb", 803, 571], ["bulb", 971, 604], ["bulb", 1126, 651],
     ["num", 6], ["bulb", 1306, 702], ["bulb", 1471, 651],
     ["num", 7], ["bulb", 1667, 596], ["bulb", 1869, 470]],
    [["num", 8], ["bulb", 964, 946], ["bulb", 1111, 917], ["bulb", 1235, 954], ["bulb", 1438, 903], ["bulb", 1680, 814], ["bulb", 1838, 760]],
    [["num", 9], ["bulb", 1585, 1010], ["bulb", 1772, 1008]]
  ];

  let numX = [1285, 1105, 1405, 1696, 872, 1277, 1612, 1040, 1669];

  let lineColors = ["#393e8e", "#989c58", "#84826c", "#8386bf", "#5c61a8", "#79793c", "#72743c", "#646232", "#b4b54e"];

  for (let r = 0; r < rows.length; r++) {
    let owner = 1;
    for (let i = 0; i < rows[r].length; i++) {
      let item = rows[r][i];
      if (item[0] == "num") {
        owner = item[1];
      } else {
        $(".lights").append(`<div class="bulb bulb-${r}-${i}" style="left:${item[1]}px; top:${item[2]}px; --c:${lineColors[owner - 1]};">
                               <div class="dim"></div>
                               <div class="halo"></div>
                             </div>`);
      }
    }
  }

  let stars = [[167, 126], [650, 130], [787, 410], [100, 465], [439, 681], [153, 806]];

  for (let i = 0; i < stars.length; i++) {
    let speed = 2 + Math.random() * 2;
    let delay = -Math.random() * speed;
    $(".lights").append(`<div class="twinkle" style="left:${stars[i][0]}px; top:${stars[i][1]}px;
                          animation-duration:${speed}s; animation-delay:${delay}s;"></div>`);
  }

  let balls = [
    [1221, 322, 53, 53, "#caa944", "#b4b54e", "#caa94499"],
    [1366, 595, 45, 46, "#a65c30", "#79793c", "#a65c3099"],
    [1749, 516, 60, 62, "#cc3f70", "#84826c", "#84826c99"],
    [872,  980, 40, 42, "#cc3f70", "#84826c", "#84826c99"],
    [1123, 812, 64, 64, "#95303a", "#646232", "#64623299"],
    [1530, 854, 57, 56, "#f7d257", "#dfdc55", "#f7d25799"],
    [1043, 619, 51, 51, "#5498d0", "#8386bf", "#8386bf99"],
    [1756, 821, 53, 53, "#2b438c", "#393e8e", "#2b438c99"],
    [1495, 394, 48, 48, "#7b96ca", "#8c8ec0", "#7b96ca99"],
    [1852, 299, 37, 37, "#60af56", "#989c58", "#989c5899"],
    [1756, 704, 37, 37, "#60af56", "#989c58", "#989c5899"],
    [1579, 82,  51, 52, "#70559e", "#5c61a8", "#5c61a899"],
    [1849, 989, 49, 49, "#952f37", "#646232", "#64623299"],
    [1747, 197, 46, 47, "#6c753b", "#72743c", "#6c753b99"]
  ];

  for (let i = 0; i < balls.length; i++) {
    let speed = 4 + Math.random() * 3;
    let delay = -Math.random() * speed;

    $(".balls").append(`<div class="ball"
                          style="left:${balls[i][0]}px; top:${balls[i][1]}px;
                                 width:${balls[i][2]}px; height:${balls[i][3]}px;
                                 --a:${balls[i][4]}; --b:${balls[i][5]}; --g:${balls[i][6]};
                                 --speed:${speed}s; --delay:${delay}s;">
                          <div class="left"></div>
                          <div class="right"></div>
                          <div class="mid"></div>
                        </div>`);
  }

  let INTRO = 3200;
  let SPEED = 0.6;
  let FLIP_WAIT = 350;
  let ROW_GAP = 350;

  let timers = [];
  let done = {};

  function later(fn, ms) {
    timers.push(setTimeout(fn, ms));
  }

  function clearTimers() {
    for (let i = 0; i < timers.length; i++) {
      clearTimeout(timers[i]);
    }
    timers = [];
  }

  function turnLine(line) {
    done[line] = true;
    $(".line" + line).addClass("cvd");
    $(".num.line" + line).addClass("on");
  }

  function runLines() {
    clearTimers();
    let t = 0;
    let lastBulb = 0;

    for (let r = 0; r < rows.length; r++) {
      let x = numX[rows[r][0][1] - 1];

      for (let i = 0; i < rows[r].length; i++) {
        let item = rows[r][i];
        let itemX = (item[0] == "num") ? numX[item[1] - 1] : item[1];

        if (itemX > x) {
          t = t + (itemX - x) / SPEED;
          x = itemX;
        }

        if (item[0] == "num") {
          let line = item[1];
          later(function () { turnLine(line); }, t);
          t = t + FLIP_WAIT;
        } else {
          later(function () { $(".bulb-" + r + "-" + i).addClass("on"); }, t);
          lastBulb = t;
        }
      }

      t = t + ROW_GAP;
    }

    later(complete, lastBulb + 200);
  }

  function complete() {
    $(".poster").addClass("complete");
    replayIntro();
    later(reset, 4800);
  }

  function reset() {
    $(".poster").removeClass("complete");
    $(".tag").removeClass("cvd");
    $(".num").removeClass("on").addClass("flipback");

    let lit = $(".bulb.on").get().reverse();
    for (let i = 0; i < lit.length; i++) {
      later(function () { $(lit[i]).removeClass("on"); }, i * 45);
    }

    later(function () {
      $(".num").addClass("notrans").removeClass("cvd flipback");
      $(".num")[0].offsetWidth;
      $(".num").removeClass("notrans");
      done = {};
    }, 1300);

    later(runLines, 2200);
  }

  function replayIntro() {
    $(".info").removeClass("intro").addClass("outro");
    later(function () {
      $(".info").removeClass("outro");
      $(".info")[0].offsetWidth;
      $(".info").addClass("intro");
    }, 1050);
  }

  later(runLines, INTRO);

  let TIP = 49;
  let INNER = 19.7;
  let PEAK = 17.6;

  let tips = [];
  let inners = [];
  for (let p = 0; p < 6; p++) {
    let a1 = (p * 60 - 90) * Math.PI / 180;
    let a2 = (p * 60 - 60) * Math.PI / 180;
    tips.push([TIP * Math.cos(a1), TIP * Math.sin(a1), 0]);
    inners.push([INNER * Math.cos(a2), INNER * Math.sin(a2), 0]);
  }
  let front = [0, 0, PEAK];
  let back = [0, 0, -PEAK];

  let faces = [];
  for (let p = 0; p < 6; p++) {
    let prev = inners[(p + 5) % 6];
    let tip = tips[p];
    let next = inners[p];
    faces.push([front, prev, tip], [front, tip, next]);
    faces.push([back, tip, prev], [back, next, tip]);
  }

  let light = [-0.45, -0.6, 0.66];

  function drawStar(angle) {
    let cy = Math.cos(angle), sy = Math.sin(angle);
    let tilt = -0.18, cx = Math.cos(tilt), sx = Math.sin(tilt);

    function turn(v) {
      let x = v[0] * cy + v[2] * sy;
      let z = -v[0] * sy + v[2] * cy;
      let y = v[1] * cx - z * sx;
      z = v[1] * sx + z * cx;
      let scale = 500 / (500 - z);
      return [x * scale, y * scale, z];
    }

    let shapes = [];
    for (let f = 0; f < faces.length; f++) {
      let A = turn(faces[f][0]), B = turn(faces[f][1]), C = turn(faces[f][2]);

      let ux = B[0] - A[0], uy = B[1] - A[1], uz = B[2] - A[2];
      let vx = C[0] - A[0], vy = C[1] - A[1], vz = C[2] - A[2];
      let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      let len = Math.sqrt(nx * nx + ny * ny + nz * nz);
      nx = nx / len; ny = ny / len; nz = nz / len;
      if (nz <= 0) continue;

      let lit = Math.max(0, nx * light[0] + ny * light[1] + nz * light[2]);
      let bright = Math.min(1, 0.55 + 0.55 * lit);
      let shine = Math.pow(lit, 12) * 40;
      let r = Math.min(255, 255 * bright + shine) | 0;
      let g = Math.min(255, 180 * bright + shine) | 0;
      let b = Math.min(255, shine * 0.5) | 0;

      shapes.push({
        depth: (A[2] + B[2] + C[2]) / 3,
        svg: `<polygon points="${A[0].toFixed(2)},${A[1].toFixed(2)} ${B[0].toFixed(2)},${B[1].toFixed(2)} ${C[0].toFixed(2)},${C[1].toFixed(2)}"
                fill="rgb(${r},${g},${b})" stroke="rgb(${r},${g},${b})" stroke-width="0.6" stroke-linejoin="round"/>`
      });
    }

    shapes.sort(function (m, n) { return m.depth - n.depth; });
    let html = "";
    for (let i = 0; i < shapes.length; i++) {
      html = html + shapes[i].svg;
    }
    return `<svg width="110" height="110" viewBox="-55 -55 110 110">${html}</svg>`;
  }

  let starAngle = 0;
  setInterval(function () {
    starAngle = starAngle + 0.035;
    $(".b1 .spin").html(drawStar(starAngle));
    $(".b2 .spin").html(drawStar(starAngle + Math.PI));
  }, 30);

  $(".big-star").on("click", function () {
    clearTimers();

    if ($(".num.cvd").length == 9) {
      if ($(".info").hasClass("outro")) {
        $(".info").removeClass("outro");
        $(".info")[0].offsetWidth;
        $(".info").addClass("intro");
      }
      reset();
      return;
    }

    $(".num").removeClass("flipback notrans");
    for (let line = 1; line <= 9; line++) {
      turnLine(line);
    }
    $(".bulb").addClass("on");
    later(complete, 1300);
  });

  $(".num, .tag").on("mouseenter", function () {
    let line = $(this).attr("data-line");
    $(".line" + line).addClass("cvd");
  });

  $(".num, .tag").on("mouseleave", function () {
    let line = $(this).attr("data-line");

    if (!done[line] && !$(".poster").hasClass("complete")) {
      $(".line" + line).removeClass("cvd");
    }
  });

  let carol = $(".carol")[0];
  carol.volume = 0.6;

  carol.play().catch(function () {});

  $(".bell").on("click", function () {
    if (carol.paused) {
      carol.play();
    } else {
      carol.pause();
    }
  });

  $(".bell").on("mouseenter", function () {
    $(".bell-tip").addClass("show");
  });
  $(".bell").on("mouseleave", function () {
    $(".bell-tip").removeClass("show");
  });

  $(".carol").on("play", function () {
    $(".bell").off("animationiteration").removeClass("settle").addClass("ring");
    $(".bell-tip").addClass("playing");
    $(".snowfall").removeClass("paused");
  });

  $(".carol").on("pause", function () {
    $(".bell-tip").removeClass("playing");
    $(".snowfall").addClass("paused");
    $(".bell").one("animationiteration", function () {
      $(".bell").removeClass("ring").addClass("settle");
    });
  });

  $(".bell").on("animationend", function () {
    $(".bell").removeClass("settle");
  });

  let SNOW_START = 101;
  let SNOW_SOFT = 117;
  let SNOW_END = 119.5;
  let BEAT = 0.275;
  let lastBeat = -1;

  setInterval(function () {
    let now = carol.currentTime;
    if (carol.paused || now < SNOW_START || now > SNOW_END) {
      if (now < SNOW_START) { lastBeat = -1; }
      return;
    }

    let beat = Math.floor((now - SNOW_START) / BEAT);
    if (beat == lastBeat) { return; }
    lastBeat = beat;

    let count = 1;
    if (beat % 4 == 0) { count = count + 3; }
    if (beat % 8 == 0) { count = count + 3; }
    if (now > SNOW_SOFT) { count = (beat % 4 == 0) ? 3 : 0; }

    for (let i = 0; i < count; i++) {
      addFlake();
    }
  }, 40);

  function addFlake() {
    let s = $(window).height() / 1080;
    let size = (6 + Math.random() * 12) * s;
    let left = Math.random() * $(window).width();
    let fall = 7 + Math.random() * 4;
    let sway = (15 + Math.random() * 35) * s;
    let swing = 2 + Math.random() * 2;
    let alpha = 0.6 + Math.random() * 0.4;

    let flake = $(`<div class="flake" style="left:${left}px; animation-duration:${fall}s;">
                     <i style="width:${size}px; height:${size}px; opacity:${alpha}; --sway:${sway}px; animation-duration:${swing}s;"></i>
                   </div>`);
    $(".snowfall").append(flake);

    flake.on("animationend", function (e) {
      if (e.target == this) { $(this).remove(); }
    });
  }

  $(".n5").on("click", function () {
    carol.currentTime = SNOW_START;
    carol.play();
  });
});
