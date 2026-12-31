(function () {
  'use strict';
  var grid = document.getElementById('homeShows');
  if (!grid) return;

  /* 2026-12-31 R57：只在最新 30 件作品里换 3 件（至少 2 个模型、本次会话不紧邻重复）。 */
  var shows = [
  {
    "id": "opus56-tea-ride",
    "file": "show-latest-opus56-tea-ride.webp",
    "hrefZh": "https://demos.specul.com/works/opus56-tea-ride.html",
    "hrefEn": "https://demos.specul.com/en/works/opus56-tea-ride.html",
    "model": "Claude Opus 5.6",
    "zh": "The Tea Ride：单 HTML 的 81.6 秒浏览器电影",
    "en": "The Tea Ride: an 81.6-second film in one HTML file",
    "altZh": "The Tea Ride：单 HTML 的 81.6 秒浏览器电影 预览图",
    "altEn": "Claude Opus 5.6 work preview"
  },
  {
    "id": "opus56-snes-impossible",
    "file": "show-latest-opus56-snes-impossible.webp",
    "hrefZh": "https://demos.specul.com/works/opus56-snes-impossible.html",
    "hrefEn": "https://demos.specul.com/en/works/opus56-snes-impossible.html",
    "model": "Claude Opus 5.6",
    "zh": "IMPOSSIBLE：SNES 实机自播技术 Demo",
    "en": "IMPOSSIBLE: a self-playing SNES tech demo",
    "altZh": "IMPOSSIBLE：SNES 实机自播技术 Demo 预览图",
    "altEn": "Claude Opus 5.6 work preview"
  },
  {
    "id": "opus56-gridlock-02",
    "file": "show-latest-opus56-gridlock-02.webp",
    "hrefZh": "https://demos.specul.com/works/opus56-gridlock-02.html",
    "hrefEn": "https://demos.specul.com/en/works/opus56-gridlock-02.html",
    "model": "Claude Opus 5.6",
    "zh": "GRIDLOCK '02：单文件 C++17 的 2002 纽约开放世界",
    "en": "GRIDLOCK '02: an open-world NYC 2002 in one C++17 file",
    "altZh": "GRIDLOCK '02：单文件 C++17 的 2002 纽约开放世界 预览图",
    "altEn": "Claude Opus 5.6 work preview"
  },
  {
    "id": "opus56-cab9-chase",
    "file": "show-latest-opus56-cab9-chase.webp",
    "hrefZh": "https://demos.specul.com/works/opus56-cab9-chase.html",
    "hrefEn": "https://demos.specul.com/en/works/opus56-cab9-chase.html",
    "model": "Claude Opus 5.6",
    "zh": "Cab 9 Chase：C++ / Vulkan 路径追踪的雨夜飞行出…",
    "en": "Cab 9 Chase: a path-traced flying-taxi chase in C++ and Vulkan",
    "altZh": "Cab 9 Chase：C++ / Vulkan 路径追踪的雨夜飞行出… 预览图",
    "altEn": "Claude Opus 5.6 work preview"
  },
  {
    "id": "opus56-4elements",
    "file": "show-latest-opus56-4elements.webp",
    "hrefZh": "https://demos.specul.com/works/opus56-4elements.html",
    "hrefEn": "https://demos.specul.com/en/works/opus56-4elements.html",
    "model": "Claude Opus 5.6",
    "zh": "4 Elements：Opus 5.6 的「火水地风」同题 3D 场景",
    "en": "4 Elements: Opus 5.6 on the shared fire-water-earth-air brief",
    "altZh": "4 Elements：Opus 5.6 的「火水地风」同题 3D 场景 预览图",
    "altEn": "Claude Opus 5.6 work preview"
  },
  {
    "id": "gpt63-astra-tenochtitlan",
    "file": "show-latest-gpt63-astra-tenochtitlan.webp",
    "hrefZh": "https://demos.specul.com/works/gpt63-astra-tenochtitlan.html",
    "hrefEn": "https://demos.specul.com/en/works/gpt63-astra-tenochtitlan.html",
    "model": "GPT-6.3 Astra",
    "zh": "Tenochtitlan：飞越 1519 年的湖上之城（CDMX Ea…",
    "en": "Tenochtitlan: flying over the lake city of 1519 (CDMX Eagle)",
    "altZh": "Tenochtitlan：飞越 1519 年的湖上之城（CDMX Ea… 预览图",
    "altEn": "GPT-6.3 Astra work preview"
  },
  {
    "id": "gpt63-astra-storm-passage",
    "file": "show-latest-gpt63-astra-storm-passage.webp",
    "hrefZh": "https://demos.specul.com/works/gpt63-astra-storm-passage.html",
    "hrefEn": "https://demos.specul.com/en/works/gpt63-astra-storm-passage.html",
    "model": "GPT-6.3 Astra",
    "zh": "Storm Passage：夜风暴里的渔船航行",
    "en": "Storm Passage: a fishing boat through a night storm",
    "altZh": "Storm Passage：夜风暴里的渔船航行 预览图",
    "altEn": "GPT-6.3 Astra work preview"
  },
  {
    "id": "gpt63-astra-shibuya-afterglow",
    "file": "show-latest-gpt63-astra-shibuya-afterglow.webp",
    "hrefZh": "https://demos.specul.com/works/gpt63-astra-shibuya-afterglow.html",
    "hrefEn": "https://demos.specul.com/en/works/gpt63-astra-shibuya-afterglow.html",
    "model": "GPT-6.3 Astra",
    "zh": "Shibuya Afterglow：雨夜涩谷开放世界驾驶",
    "en": "Shibuya Afterglow: open-world driving through rainy Shibuya",
    "altZh": "Shibuya Afterglow：雨夜涩谷开放世界驾驶 预览图",
    "altEn": "GPT-6.3 Astra work preview"
  },
  {
    "id": "gpt63-astra-salmon-run",
    "file": "show-latest-gpt63-astra-salmon-run.webp",
    "hrefZh": "https://demos.specul.com/works/gpt63-astra-salmon-run.html",
    "hrefEn": "https://demos.specul.com/en/works/gpt63-astra-salmon-run.html",
    "model": "GPT-6.3 Astra",
    "zh": "Salmon Run：扮演一块逆流洄游的三文鱼刺身",
    "en": "Salmon Run: be a salmon fillet swimming upriver",
    "altZh": "Salmon Run：扮演一块逆流洄游的三文鱼刺身 预览图",
    "altEn": "GPT-6.3 Astra work preview"
  },
  {
    "id": "gpt63-astra-rubcraft",
    "file": "show-latest-gpt63-astra-rubcraft.webp",
    "hrefZh": "https://demos.specul.com/works/gpt63-astra-rubcraft.html",
    "hrefEn": "https://demos.specul.com/en/works/gpt63-astra-rubcraft.html",
    "model": "GPT-6.3 Astra",
    "zh": "Rubcraft：樱花河谷里可挖可飞的 WebGPU 体素世界",
    "en": "Rubcraft: a diggable, flyable WebGPU voxel valley",
    "altZh": "Rubcraft：樱花河谷里可挖可飞的 WebGPU 体素世界 预览图",
    "altEn": "GPT-6.3 Astra work preview"
  },
  {
    "id": "gpt63-astra-perihelion",
    "file": "show-latest-gpt63-astra-perihelion.webp",
    "hrefZh": "https://demos.specul.com/works/gpt63-astra-perihelion.html",
    "hrefEn": "https://demos.specul.com/en/works/gpt63-astra-perihelion.html",
    "model": "GPT-6.3 Astra",
    "zh": "PERIHELION 近日点：Rust/WASM + WebGPU 的…",
    "en": "PERIHELION: Rust/WASM + WebGPU orbital fleet combat",
    "altZh": "PERIHELION 近日点：Rust/WASM + WebGPU 的… 预览图",
    "altEn": "GPT-6.3 Astra work preview"
  },
  {
    "id": "gpt63-astra-mist-island",
    "file": "show-latest-gpt63-astra-mist-island.webp",
    "hrefZh": "https://demos.specul.com/works/gpt63-astra-mist-island.html",
    "hrefEn": "https://demos.specul.com/en/works/gpt63-astra-mist-island.html",
    "model": "GPT-6.3 Astra",
    "zh": "雾岛灯塔：潮待 / MINATO · 18：42 的电影化漫游",
    "en": "Mist Island Lighthouse: a cinematic roam at Minato, 18: 42",
    "altZh": "雾岛灯塔：潮待 / MINATO · 18：42 的电影化漫游 预览图",
    "altEn": "GPT-6.3 Astra work preview"
  },
  {
    "id": "gpt63-astra-fold-here",
    "file": "show-latest-gpt63-astra-fold-here.webp",
    "hrefZh": "https://demos.specul.com/works/gpt63-astra-fold-here.html",
    "hrefEn": "https://demos.specul.com/en/works/gpt63-astra-fold-here.html",
    "model": "GPT-6.3 Astra",
    "zh": "FOLD HERE：折地图，把 45.72 米变成 2.6 米",
    "en": "FOLD HERE: fold the map, turn 45.72 m into 2.6 m",
    "altZh": "FOLD HERE：折地图，把 45.72 米变成 2.6 米 预览图",
    "altEn": "GPT-6.3 Astra work preview"
  },
  {
    "id": "gpt63-astra-afterlight",
    "file": "show-latest-gpt63-astra-afterlight.webp",
    "hrefZh": "https://demos.specul.com/works/gpt63-astra-afterlight.html",
    "hrefEn": "https://demos.specul.com/en/works/gpt63-astra-afterlight.html",
    "model": "GPT-6.3 Astra",
    "zh": "Afterlight：一条长提示词生成的光追废弃泳池",
    "en": "Afterlight: a path-traced abandoned pool from one long prompt",
    "altZh": "Afterlight：一条长提示词生成的光追废弃泳池 预览图",
    "altEn": "GPT-6.3 Astra work preview"
  },
  {
    "id": "gpt63-astra-4elements",
    "file": "show-latest-gpt63-astra-4elements.webp",
    "hrefZh": "https://demos.specul.com/works/gpt63-astra-4elements.html",
    "hrefEn": "https://demos.specul.com/en/works/gpt63-astra-4elements.html",
    "model": "GPT-6.3 Astra",
    "zh": "4 Elements：Astra 6.3 Max 的「火水地风」同题…",
    "en": "4 Elements: Astra 6.3 Max on the shared fire-water-earth-air brief",
    "altZh": "4 Elements：Astra 6.3 Max 的「火水地风」同题… 预览图",
    "altEn": "GPT-6.3 Astra work preview"
  },
  {
    "id": "gpt-ada-project-genesis",
    "file": "show-latest-gpt-ada-project-genesis.webp",
    "hrefZh": "https://demos.specul.com/works/gpt-ada-project-genesis.html",
    "hrefEn": "https://demos.specul.com/en/works/gpt-ada-project-genesis.html",
    "model": "GPT-Ada",
    "zh": "Project Genesis × GPT-ADA：观测一座数字宇宙的…",
    "en": "Project Genesis × GPT-ADA: an observatory for a digital universe",
    "altZh": "Project Genesis × GPT-ADA：观测一座数字宇宙的… 预览图",
    "altEn": "GPT-Ada work preview"
  },
  {
    "id": "gemini4-neon-torchlight",
    "file": "show-latest-gemini4-neon-torchlight.webp",
    "hrefZh": "https://demos.specul.com/works/gemini4-neon-torchlight.html",
    "hrefEn": "https://demos.specul.com/en/works/gemini4-neon-torchlight.html",
    "model": "Gemini 4 Neon",
    "zh": "Torchlight Depths：用光画出来的像素地牢",
    "en": "Torchlight Depths: a pixel dungeon drawn in light",
    "altZh": "Torchlight Depths：用光画出来的像素地牢 预览图",
    "altEn": "Gemini 4 Neon work preview"
  },
  {
    "id": "gemini4-neon-synthwave-runner",
    "file": "show-latest-gemini4-neon-synthwave-runner.webp",
    "hrefZh": "https://demos.specul.com/works/gemini4-neon-synthwave-runner.html",
    "hrefEn": "https://demos.specul.com/en/works/gemini4-neon-synthwave-runner.html",
    "model": "Gemini 4 Neon",
    "zh": "Synthwave Runner：让 Gemini 现场设计路线的 3…",
    "en": "Synthwave Runner: a 3D neon runner whose course Gemini designs live",
    "altZh": "Synthwave Runner：让 Gemini 现场设计路线的 3… 预览图",
    "altEn": "Gemini 4 Neon work preview"
  },
  {
    "id": "gemini4-neon-scramble",
    "file": "show-latest-gemini4-neon-scramble.webp",
    "hrefZh": "https://demos.specul.com/works/gemini4-neon-scramble.html",
    "hrefEn": "https://demos.specul.com/en/works/gemini4-neon-scramble.html",
    "model": "Gemini 4 Neon",
    "zh": "NEON SCRAMBLE：Pegman 冲刺涩谷十字路口",
    "en": "NEON SCRAMBLE: Pegman races across Shibuya Crossing",
    "altZh": "NEON SCRAMBLE：Pegman 冲刺涩谷十字路口 预览图",
    "altEn": "Gemini 4 Neon work preview"
  },
  {
    "id": "gemini4-neon-4elements",
    "file": "show-latest-gemini4-neon-4elements.webp",
    "hrefZh": "https://demos.specul.com/works/gemini4-neon-4elements.html",
    "hrefEn": "https://demos.specul.com/en/works/gemini4-neon-4elements.html",
    "model": "Gemini 4 Neon",
    "zh": "4 Elements：Neon 4 Extra High 的「火水地风…",
    "en": "4 Elements: Neon 4 Extra High on the shared fire-water-earth-air brief",
    "altZh": "4 Elements：Neon 4 Extra High 的「火水地风… 预览图",
    "altEn": "Gemini 4 Neon work preview"
  },
  {
    "id": "gemini-helium-guagua",
    "file": "show-latest-gemini-helium-guagua.webp",
    "hrefZh": "https://demos.specul.com/works/gemini-helium-guagua.html",
    "hrefEn": "https://demos.specul.com/en/works/gemini-helium-guagua.html",
    "model": "Gemini Helium",
    "zh": "Gemini Helium 8 项一击视觉编程基准（Guagua Be…",
    "en": "Gemini Helium on 8 one-shot visual coding suites (Guagua Bench)",
    "altZh": "Gemini Helium 8 项一击视觉编程基准（Guagua Be… 预览图",
    "altEn": "Gemini Helium work preview"
  },
  {
    "id": "sonnet56-sunset-coast",
    "file": "show-latest-sonnet56-sunset-coast.webp",
    "hrefZh": "https://demos.specul.com/works/sonnet56-sunset-coast.html",
    "hrefEn": "https://demos.specul.com/en/works/sonnet56-sunset-coast.html",
    "model": "Claude Sonnet 5.6",
    "zh": "夕阳海岸线：同一道赛车题的 Sonnet 5.6 三档做法",
    "en": "Sunset Coast: the same racing brief across three Sonnet 5.6 effort…",
    "altZh": "夕阳海岸线：同一道赛车题的 Sonnet 5.6 三档做法 预览图",
    "altEn": "Claude Sonnet 5.6 work preview"
  },
  {
    "id": "sonnet56-hamster-haymaker",
    "file": "show-latest-sonnet56-hamster-haymaker.webp",
    "hrefZh": "https://demos.specul.com/works/sonnet56-hamster-haymaker.html",
    "hrefEn": "https://demos.specul.com/en/works/sonnet56-hamster-haymaker.html",
    "model": "Claude Sonnet 5.6",
    "zh": "仓鼠拳击馆：Sonnet 5.6 低/中档搭出的 3D 拳击游戏",
    "en": "Hamster Haymaker: a 3D boxing game built by Sonnet 5.6 Low and Medium",
    "altZh": "仓鼠拳击馆：Sonnet 5.6 低/中档搭出的 3D 拳击游戏 预览图",
    "altEn": "Claude Sonnet 5.6 work preview"
  },
  {
    "id": "opus56-tordam",
    "file": "show-latest-opus56-tordam.webp",
    "hrefZh": "https://demos.specul.com/works/opus56-tordam.html",
    "hrefEn": "https://demos.specul.com/en/works/opus56-tordam.html",
    "model": "Claude Opus 5.6",
    "zh": "TORDAM：Claude Opus 5.6 经 Higgsfield…",
    "en": "TORDAM: a 3v3 third-person hero shooter generated by Claude Opus 5.6…",
    "altZh": "TORDAM：Claude Opus 5.6 经 Higgsfield… 预览图",
    "altEn": "Claude Opus 5.6 work preview"
  },
  {
    "id": "opus56-leviathan-city",
    "file": "show-latest-opus56-leviathan-city.webp",
    "hrefZh": "https://demos.specul.com/works/opus56-leviathan-city.html",
    "hrefEn": "https://demos.specul.com/en/works/opus56-leviathan-city.html",
    "model": "Claude Opus 5.6",
    "zh": "载着一座城的天空鲸",
    "en": "Leviathan, a City on a Sky Whale",
    "altZh": "载着一座城的天空鲸 预览图",
    "altEn": "Claude Opus 5.6 work preview"
  },
  {
    "id": "opus56-kyoto-rain",
    "file": "show-latest-opus56-kyoto-rain.webp",
    "hrefZh": "https://demos.specul.com/works/opus56-kyoto-rain.html",
    "hrefEn": "https://demos.specul.com/en/works/opus56-kyoto-rain.html",
    "model": "Claude Opus 5.6",
    "zh": "雨ノ都：撑伞走进霓虹雨夜的京都",
    "en": "Rainy Night in Kyoto (Ame no Miyako)",
    "altZh": "雨ノ都：撑伞走进霓虹雨夜的京都 预览图",
    "altEn": "Claude Opus 5.6 work preview"
  },
  {
    "id": "opus56-downhill-sf",
    "file": "show-latest-opus56-downhill-sf.webp",
    "hrefZh": "https://demos.specul.com/works/opus56-downhill-sf.html",
    "hrefEn": "https://demos.specul.com/en/works/opus56-downhill-sf.html",
    "model": "Claude Opus 5.6",
    "zh": "DOWNHILL SF：Opus 5.6 用 Higgsfield M…",
    "en": "DOWNHILL SF: a browser 3D skateboarding game built with Opus 5.6 and…",
    "altZh": "DOWNHILL SF：Opus 5.6 用 Higgsfield M… 预览图",
    "altEn": "Claude Opus 5.6 work preview"
  },
  {
    "id": "opus56-bike-around-nyc",
    "file": "show-latest-opus56-bike-around-nyc.webp",
    "hrefZh": "https://demos.specul.com/works/opus56-bike-around-nyc.html",
    "hrefEn": "https://demos.specul.com/en/works/opus56-bike-around-nyc.html",
    "model": "Claude Opus 5.6",
    "zh": "Bike Around NYC：Opus 5.6 多 Agent 重建…",
    "en": "Bike Around NYC: multiple Opus 5.6 agents rebuild Manhattan for 3D…",
    "altZh": "Bike Around NYC：Opus 5.6 多 Agent 重建… 预览图",
    "altEn": "Claude Opus 5.6 work preview"
  },
  {
    "id": "opus56-asuma-watch",
    "file": "show-latest-opus56-asuma-watch.webp",
    "hrefZh": "https://demos.specul.com/works/opus56-asuma-watch.html",
    "hrefEn": "https://demos.specul.com/en/works/opus56-asuma-watch.html",
    "model": "Claude Opus 5.6",
    "zh": "拆掉擒纵叉，机械表能跑多快？",
    "en": "What Happens If You Remove the Pallet Fork?",
    "altZh": "拆掉擒纵叉，机械表能跑多快？ 预览图",
    "altEn": "Claude Opus 5.6 work preview"
  },
  {
    "id": "minicpm-o-55-duplex",
    "file": "show-latest-minicpm-o-55-duplex.webp",
    "hrefZh": "https://demos.specul.com/works/minicpm-o-55-duplex.html",
    "hrefEn": "https://demos.specul.com/en/works/minicpm-o-55-duplex.html",
    "model": "MiniCPM-o 5.5",
    "zh": "MiniCPM-o 5.5：官方实时全双工通话体验页",
    "en": "MiniCPM-o 5.5: official realtime duplex playground",
    "altZh": "MiniCPM-o 5.5：官方实时全双工通话体验页 预览图",
    "altEn": "MiniCPM-o 5.5 work preview"
  }
];

  var isEn = (document.documentElement.lang || '').indexOf('en') === 0 || location.pathname.indexOf('/en/') === 0;
  var last = [];
  try { last = JSON.parse(sessionStorage.getItem('specul-home-shows') || '[]'); } catch (e) {}
  if (!Array.isArray(last)) last = [];

  var chosen = shows.slice(0, 3);
  for (var tries = 0; tries < 60; tries++) {
    var pool = shows.slice();
    for (var i = pool.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = pool[i]; pool[i] = pool[j]; pool[j] = t;
    }
    chosen = pool.slice(0, 3);
    var distinctModels = chosen.map(function (x) { return x.model; }).filter(function (x, i, a) { return a.indexOf(x) === i; }).length;
    var noRepeat = last.length !== 3 || !chosen.some(function (x) { return last.indexOf(x.id) !== -1; });
    if (distinctModels >= 2 && noRepeat) break;
  }

  try {
    sessionStorage.setItem('specul-home-shows', JSON.stringify(chosen.map(function (x) { return x.id; })));
  } catch (e) {}

  function card(x) {
    var a = document.createElement('a');
    a.className = 'hm-show';
    a.href = isEn ? x.hrefEn : x.hrefZh;
    var img = document.createElement('img');
    img.src = (isEn ? '../home-shots/' : 'home-shots/') + x.file;
    img.alt = isEn ? x.altEn : x.altZh;
    img.width = 960;
    img.height = 540;
    img.loading = 'eager';
    img.decoding = 'async';
    var cap = document.createElement('span');
    cap.className = 'hm-show-cap';
    var small = document.createElement('small');
    small.textContent = x.model;
    var b = document.createElement('b');
    var zh = document.createElement('span');
    zh.setAttribute('data-zh', '');
    zh.textContent = x.zh;
    var en = document.createElement('span');
    en.setAttribute('data-en', '');
    en.textContent = x.en;
    b.appendChild(zh);
    b.appendChild(en);
    cap.appendChild(small);
    cap.appendChild(b);
    a.appendChild(img);
    a.appendChild(cap);
    return a;
  }

  grid.textContent = '';
  chosen.forEach(function (x) { grid.appendChild(card(x)); });
})();
