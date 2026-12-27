// The first, second and third entries in each group are Japanese, English and simplified Chinese.
const exhibition = (() => {
  const labels = {
    online: ["オンライン展示", "Online exhibition", "线上展览"],
    about: ["資料館について", "About", "关于本馆"],
    recommend: ["こんな方におすすめ", "Who might enjoy a visit", "适合人群"],
    location: ["福島県いわき市内郷白水町", "Uchigo-Shiramizu, Iwaki, Fukushima", "福岛县磐城市内乡白水町"],
    intro: ["石炭を掘る人、運ぶ人、家で待つ人。\n常磐炭田の暮らしを、写真と道具でたどります。", "Meet the people who mined coal in this valley. Photographs and the tools they used tell the story of life in the Jōban coalfield.", "这里的山谷曾是矿工们采煤的地方。\n让我们通过照片和工具，走近常磐煤田的工作与生活。"],
    play: ["AI映像を見る", "Watch film", "观看AI影像"],
    visit: ["見学案内", "Plan a visit", "参观信息"],
    prev: ["前の写真", "Previous photograph", "上一张照片"],
    next: ["次の写真", "Next photograph", "下一张照片"],
    close: ["展示を閉じる", "Close exhibition", "关闭展览"],
    film: ["古写真から生まれた映像", "Photographs in motion", "老照片里的影像"],
    compare: ["写真で見る町の今昔", "Then and now", "照片中的今昔"],
    tools: ["炭鉱の道具と暮らし", "Tools and daily life", "煤矿工具与日常生活"],
    movieNote: ["30秒・無音　明治の古写真3点と資料館の写真2点から、AIで奥行きを推定し、視点の移動と煙の動きを加えました。当時の様子を想像するための映像です。", "30 seconds, silent. AI estimated depth in three Meiji-era photographs and two museum photos. Camera movement and drifting smoke were added to interpret the still images.", "30秒无声短片。以三幅明治时期的老照片和两幅资料馆照片为素材，利用AI估算景深，加入镜头移动与烟雾效果。画面是对当时景象的艺术再现。"],
    stills: ["古写真の出典と原本を見る", "View the source photographs", "查看老照片和原始出处"],
    still1: ["内郷炭坑（1908年刊）", "Uchigō mine (pub. 1908)", "内乡煤矿（1908年出版）"],
    still2: ["磐城の炭坑（1910年刊）", "Iwaki mine (pub. 1910)", "磐城煤矿（1910年出版）"],
    still3: ["湯本温泉（1908年刊）", "Yumoto (pub. 1908)", "汤本温泉（1908年出版）"],
    filmSource: ["国立国会図書館デジタルコレクション所収『福島県写真帖』第49・50図と『皇太子殿下行啓紀念帖』110コマの写真を切り抜き、映像用に加工しました。年は写真帖の刊行年です。", "Cropped and animated from the National Diet Library Digital Collections, Japan. Fukushima Prefecture Photo Album, plates 49–50, and the commemorative album of the Crown Prince’s visit, frame 110. Dates refer to publication.", "取自日本国立国会图书馆数字馆藏《福岛县写真帖》第49、50图和《皇太子殿下行启纪念帖》第110帧，经裁剪并制作成影像。年份为出版年份。"],
    shiramizu: ["内郷白水町", "Shiramizu", "内乡白水町"],
    uchigo: ["内郷駅", "Uchigō Station", "内乡站"],
    yumoto: ["湯本", "Yumoto", "汤本"],
    shiramizuStory: ["左下から右上へ、新川に沿って延びる道をたどってみましょう。この谷を走っていた石炭専用の高倉線は1963年に廃止され、線路跡の一部が市道になりました。", "Follow the road along the river from lower left to upper right. The Takakura coal railway once ran through this valley. After the line closed in 1963, part of its route became a city road.", "请从左下向右上看，沿着新川找一找河边的道路。曾经穿过山谷的运煤专线高仓线于1963年废止，部分路段改成了市道。"],
    uchigoStory: ["斜めに走る線路の幅を見比べてください。内郷駅には各炭鉱から貨車が集まり、ここで列車を組み替えました。線路が何本も並んでいた場所の一部に、今は住宅が見えます。", "Compare the width of the railway yard. Coal wagons from different mines were sorted into trains at Uchigō. Houses now stand on some of the former sidings.", "请对比斜穿照片的铁路用地有多宽。各煤矿的货车曾在内乡站重新编组，如今部分铁轨所在的地方已建起住宅。"],
    yumotoStory: ["左は明治の写真帖に残る湯本温泉、右は2026年に跨線橋から見た湯本駅です。撮影地点は異なります。線路のそばに広がる町並みを見比べてください。", "On the left is the hot spring town of Yumoto in a Meiji-era album. On the right is Yumoto Station from a footbridge in 2026. The viewpoints differ. Look at the town beside the tracks.", "左侧为明治时期写真帖中的汤本温泉，右侧是2026年从跨线桥望向汤本站的景色。两张照片的拍摄位置不同，请留意铁道旁的街景。"],
    adjust: ["古い写真が占める割合", "Width of the historical photo", "老照片显示比例"],
    oldDate: ["1961〜1969年", "1961–1969", "1961至1969年"],
    newDate: ["2019年度", "FY 2019", "2019年度"],
    bookDate: ["1908年刊", "Pub. 1908", "1908年出版"],
    today: ["2026年8月", "Aug 2026", "2026年8月"],
    half: ["半分ずつ", "Split view", "对半显示"],
    drag: ["境目を左右に動かすか、年代を選ぶと写真が切り替わります。", "Drag the divider, use the arrow keys or choose a date to see one photo.", "左右拖动分界线，或选择年代查看整张照片。"],
    gsi: ["国土地理院「地理院タイル」", "GSI Maps, Japan", "日本国土地理院地图瓦片"],
    mosaic: ["の空中写真を接合し、同じ範囲に切り抜きました。", " · Aerial photographs joined and cropped to the same area.", "的航拍照片经拼接和等范围裁剪。"],
    town: ["いわき市の解説", "History from Iwaki City", "磐城市的介绍"],
    book: ["国立国会図書館『福島県写真帖』", "Fukushima album, National Diet Library", "日本国立国会图书馆《福岛县写真帖》"],
    station: ["湯本駅", "Yumoto Station", "汤本站"],
    changes: ["（両写真を切り抜き・縮小）", "(both images cropped and resized)", "（两图经裁剪及缩放）"],
    mine: ["炭鉱の仕事", "At the mine", "矿上的工作"],
    home: ["暮らしの道具", "Daily life", "日常生活"],
    catalog: ["常磐炭田ネットワーク「みろく沢炭鉱資料館」所蔵品目録", "Mirokuzawa collection catalogue, Jōban Coalfield Network", "常磐煤田网络・馆藏目录"],
    testimony: ["映画『作兵衛さんと日本を掘る』公式サイトに掲載された渡辺為雄さんの回想より。", "Based on Tameo Watanabe’s recollections on the website for the documentary Sakubei and the Mining of Japan.", "根据纪录片《作兵卫与挖掘日本》官网刊登的渡边为雄口述整理。"],
    photo: ["資料館の展示風景", "Museum photograph", "馆内外展品照片"],
    art: ["解説用のAIイラスト", "AI illustration", "AI示意图"],
  };

  const scenes = [
    ["archive/stacks", ["内郷炭坑  『福島県写真帖』1908年刊", "Uchigō mine · Fukushima album, published 1908", "内乡煤矿 · 《福岛县写真帖》1908年出版"]],
    ["collection/entrance", ["内郷白水町　｜　みろく沢炭砿資料館の入口", "Shiramizu · Museum entrance", "内乡白水町 · 资料馆入口"]],
    ["collection/wagon", ["資料館の庭　｜　石炭を運んだ炭車", "Museum grounds · Coal wagon", "资料馆庭院 · 运煤矿车"]],
  ];
  const subtitles = [
    [0.4, 7.2, "内郷炭坑の煙突　1908年刊", "Chimneys at Uchigō mine · Published in 1908", "内乡煤矿，烟囱升起浓烟 · 1908年出版"],
    [7.6, 13.2, "丘の炭坑と木組みの桟橋　1910年刊", "A hillside mine and a wooden trestle below · Published in 1910", "山坡上的煤矿和山脚下的木栈桥 · 1910年出版"],
    [13.6, 19.2, "線路沿いの湯本温泉　1908年刊", "Homes by the tracks in Yumoto · Published in 1908", "沿铁路而建的汤本温泉街 · 1908年出版"],
    [19.6, 23.4, "みろく沢炭砿資料館の庭に残るレール", "Rails in the grounds of Mirokuzawa Coal Mine Museum", "资料馆院子里保留下来的铁轨"],
    [23.7, 29.6, "石炭を積んで走った炭車", "Wagons like this carried coal along the rails.", "矿工用这样的矿车沿铁轨运送煤炭。"],
  ];
  const items = [
    {
      "image": "lamps",
      "number": "126",
      "title": ["カンテラ", "Miner’s lamp", "矿灯"],
      "use": ["手元を照らす", "Light the work area", "照亮作业面"],
      "detail": ["日の光が届かない坑内で、足もとや手元を照らしたあかりです。カーバイト式のカンテラは、水とカーバイトが反応して生じるガスの炎を使いました。", "Deep underground, miners relied on lamps to see where they stepped and worked. In a carbide lamp, water reacted with carbide to produce the gas that fed the flame.", "阳光照不到井下，矿工走路、采煤都得靠矿灯照明。电石灯利用水和电石反应产生的气体，点燃后发出亮光。"]
    },
    {
      "image": "helmets",
      "number": "129・130",
      "title": ["ヘルメットとヘッドランプ", "Helmet and headlamp", "安全帽和头灯"],
      "use": ["両手で働く", "Keep both hands free", "腾出双手"],
      "detail": ["顔を向けた先に光が当たるので、両手でつるはしを握れます。電池式のものは、腰のベルトにつけた蓄電池と頭のランプをコードでつなぎました。", "The beam followed the miner’s gaze, leaving both hands free to swing a pick. On electric models, a cord ran from the lamp to a battery worn on the belt.", "头转向哪里，灯光就照到哪里，矿工能腾出双手握紧镐柄。有些头灯用电线连着腰带上的蓄电池。"]
    },
    {
      "image": "wagon",
      "number": "86",
      "title": ["炭車（トロッコ）", "Coal wagon", "运煤矿车"],
      "use": ["石炭を運ぶ", "Carry coal", "运送煤炭"],
      "detail": ["掘り出した石炭を荷台に積み、レールの上を走らせました。資料館の目録には、常磐炭鉱の鹿島坑で使われた１トンの鉄製炭車が載っています。", "Miners loaded the coal they dug into wagons that ran on rails. The museum catalogue lists a one-tonne iron wagon from the Kashima pit of the Jōban coal mines.", "矿工把采出的煤装进矿车，沿轨道运走。馆藏目录中记载着一辆来自常磐煤矿鹿岛坑的一吨级铁制矿车。"]
    },
    {
      "image": "hoist",
      "number": "87",
      "title": ["巻き上げ機", "Mine hoist", "矿井提升机"],
      "use": ["炭車を引く", "Pull wagons uphill", "牵引矿车"],
      "detail": ["石炭を積んだ重い炭車を、どうやって坂の上まで運んだのでしょう。巻き上げ機は、回転する胴にロープを巻き取り、炭車を斜面に沿って引き上げました。", "How did a wagon full of coal get up a steep slope? A hoist wound a rope around a rotating drum, pulling the loaded wagon uphill.", "满载煤炭的矿车怎么爬上陡坡？提升机的卷筒转动时，绳索一圈圈缠绕到卷筒上，把矿车沿着斜坡拉上去。"]
    },
    {
      "image": "bento",
      "number": "69",
      "title": ["弁当箱", "Lunch box", "饭盒"],
      "use": ["昼食を携える", "Pack a meal", "带饭下井"],
      "detail": ["初代館長の渡辺為雄さんは、朝6時に弁当とカンテラ、つるはしの刃先を背負って坑道を下りました。歩きながら、その日どこを掘るか考えたそうです。", "At six in the morning, museum founder Tameo Watanabe headed underground with his lunch, lamp and pick tips on his back. On the way down, he planned where to dig that day.", "清晨六点，首任馆长渡边为雄背着便当、矿灯和镐尖，沿坑道往下走。他回忆说，路上就在盘算当天要挖哪里。"]
    },
    {
      "image": "washing",
      "number": "48",
      "title": ["たらいと洗濯板", "Washtub and washboard", "洗衣盆和搓衣板"],
      "use": ["衣類を洗う", "Wash clothes", "洗衣去污"],
      "detail": ["炭鉱の社宅で使った洗濯道具です。たらいに水を張り、ぬらした衣類を板のでこぼこにこすりつけました。袖口など、汚れたところをねらって洗えます。", "In miners’ homes, families filled a tub with water and rubbed wet clothes against the ridges of a washboard. They could work on one grimy spot at a time, such as a shirt cuff.", "在矿区的职工住宅里，人们用盆盛水，把湿衣服放在搓衣板的凸棱上来回搓洗。袖口这类容易脏的地方，可以单独多搓几下。"]
    },
    {
      "image": "iron",
      "number": "32",
      "title": ["炭火アイロン", "Charcoal iron", "炭火熨斗"],
      "use": ["しわを伸ばす", "Press clothes", "熨平衣物"],
      "detail": ["ふたを開けて、火のついた木炭を中に入れました。底に伝わる熱と本体の重みで、布のしわを伸ばします。側面の空気穴で火加減を調節しました。", "People lifted the lid and put glowing charcoal inside. The hot base and the weight of the iron smoothed out wrinkles. Vents in the sides helped control the heat.", "打开盖子，放入烧红的木炭。靠底板的热量和熨斗自身的重量，就能把布上的褶皱熨平。侧面的通气孔用来调节火力。"]
    },
    {
      "image": "kettle",
      "number": "52",
      "title": ["七輪と鉄瓶", "Charcoal stove and iron kettle", "炭炉和铁壶"],
      "use": ["湯を沸かす", "Boil water", "烧水"],
      "detail": ["炭鉱の社宅では、七輪で炭火をおこし、水を入れた鉄瓶をのせて湯を沸かしました。七輪の下にある小さな窓の開き具合で、火の強さを調節しました。", "In miners’ homes, families boiled water in an iron kettle over a small charcoal stove called a shichirin. A little vent near the base let them adjust the heat.", "矿工家里用小炭炉烧水。点着木炭后，把装了水的铁壶放在炉上。炉子下方有个小风门，开大或关小就能调节火力。"]
    }
  ];

  const get = selector => document.querySelector(selector);
  const all = selector => document.querySelectorAll(selector);
  const viewer = get(".viewer");
  const video = get(".viewer video");
  const range = get(".compare-box input");
  const source = get("#scene-caption").href;
  let language = 0;
  let scene = 0;
  let place = "uchigo";
  let selected = 0;
  const t = key => labels[key][language];

  function showScene(index) {
    scene = (index + scenes.length) % scenes.length;
    const [file, caption] = scenes[scene];
    const image = get("#scene");
    image.src = "assets/" + file + ".webp";
    image.dataset.index = scene;
    const credit = get("#scene-caption");
    credit.textContent = caption[language];
    credit.title = scene === 0 ? t("book") : "";
    if (scene === 0) credit.href = source;
    else credit.removeAttribute("href");
    get(".folio b").textContent = String(scene + 1).padStart(2, "0");
    get(".folio").style.setProperty("--progress", (scene + 1) * 100 / scenes.length + "%");
  }

  function setSplit(value) {
    range.value = value;
    range.setAttribute("aria-valuetext", get(".periods button").textContent + " · " + value + "%");
    get(".compare-box").style.setProperty("--portion", value + "%");
    all("[data-value]").forEach(button => {
      button.setAttribute("aria-pressed", Number(button.dataset.value) === Number(value));
    });
  }

  function compare(location) {
    place = location;
    const ground = place === "yumoto";
    const then = ground ? "archive/yumoto" : "places/" + place + "-then";
    const now = ground ? "places/yumoto-2026" : "places/" + place + "-now";
    const before = t(ground ? "bookDate" : "oldDate");
    const after = t(ground ? "today" : "newDate");
    const oldPhoto = get(".compare-box .then");
    const newPhoto = get(".compare-box .now");
    oldPhoto.src = "assets/" + then + ".webp";
    newPhoto.src = "assets/" + now + ".webp";
    oldPhoto.alt = t(place) + " · " + before;
    newPhoto.alt = t(place) + " · " + after;
    all("[data-place]").forEach(button => button.setAttribute("aria-pressed", button.dataset.place === place));
    get('[data-value="100"]').textContent = before;
    get('[data-value="0"]').textContent = after;
    get("#observation").textContent = t(place + "Story");
    get("#gsi-credit").hidden = ground;
    get("#yumoto-credit").hidden = !ground;
    get("#town").href = "https://www.city.iwaki.lg.jp/www/contents/" +
      (place === "uchigo" ? "1544590360053" : "1455183756728") + "/index.html";
    setSplit(50);
  }

  function showItem(index) {
    selected = index;
    const item = items[index];
    const illustration = selected >= 4;
    all("[data-item]").forEach(button => button.setAttribute("aria-pressed", Number(button.dataset.item) === index));
    const photo = get(".object img");
    photo.classList.toggle("illustration", illustration);
    photo.src = "assets/collection/" + item.image + ".webp";
    photo.alt = item.title[language] + " · " + t(illustration ? "art" : "photo");
    photo.dataset.photo = item.image;
    get(".object figcaption").textContent = t(illustration ? "art" : "photo");
    get(".object-text small").textContent = item.use[language];
    get(".object-text h3").textContent = item.title[language];
    get(".object-text p").textContent = item.detail[language];
    get("#reference").textContent = " No. " + item.number;
    get("#testimony").hidden = item.image !== "bento";
  }

  function displayShelf(index) {
    const group = Math.floor(index / 4);
    const shelf = get(".shelf");
    all("[data-shelf]").forEach(button => button.setAttribute("aria-pressed", Number(button.dataset.shelf) === group));
    shelf.replaceChildren();
    items.forEach((item, i) => {
      if (Math.floor(i / 4) !== group) return;
      const thumbnail = new Image();
      thumbnail.src = "assets/collection/" + item.image + ".webp";
      thumbnail.alt = "";
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.item = i;
      button.append(thumbnail, item.title[language]);
      button.addEventListener("click", () => showItem(i));
      shelf.append(button);
    });
    showItem(index);
  }

  function loadFilm() {
    if (video.hasAttribute("src")) return;
    video.src = "assets/coalfield.mp4";
    get(".stills").querySelectorAll("img").forEach(image => {
      image.src = "assets/" + image.dataset.file + ".webp";
    });
    if (!window.VTTCue) return;
    ["ja", "en", "zh"].forEach((lang, index) => {
      const track = video.addTextTrack("subtitles", ["日本語", "English", "中文"][index], lang);
      subtitles.forEach(([start, end, ...text]) => track.addCue(new VTTCue(start, end, text[index])));
      track.mode = index === language ? "showing" : "disabled";
    });
  }

  function localize(lang) {
    language = ["ja", "en", "zh"].indexOf(lang);
    get("#locale").textContent = get(".language-links").selectedOptions[0].textContent;
    all("[data-t]").forEach(node => { node.textContent = t(node.dataset.t); });
    all("[data-label]").forEach(node => node.setAttribute("aria-label", t(node.dataset.label)));
    showScene(scene);
    Array.from(video.textTracks).forEach((track, i) => {
      track.mode = i === language ? "showing" : "disabled";
    });
  }

  // Only play after a direct click. Opening a shared address leaves playback to the visitor.
  function route(play = false) {
    const page = location.hash.slice(1);
    if (page !== "film" && !video.paused) video.pause();
    if (!["film", "compare", "tools"].includes(page)) {
      if (viewer.open) viewer.close();
      return;
    }
    all("[data-page]").forEach(panel => { panel.hidden = panel.dataset.page !== page; });
    get("#viewer-title").textContent = t(page);
    if (page === "compare") compare(place);
    if (page === "tools") displayShelf(selected);
    if (!viewer.open) viewer.showModal();
    viewer.scrollTop = 0;
    if (page === "film") {
      loadFilm();
      if (play) video.play().catch(() => { /* Browser controls remain available. */ });
    }
  }

  function dismiss() {
    video.pause();
    viewer.close();
    if (history.state?.exhibition) history.back();
    else {
      history.replaceState(null, "", "#online");
      get("#online").scrollIntoView();
    }
  }

  function start() {
    get("#prev").addEventListener("click", () => showScene(scene - 1));
    get("#next").addEventListener("click", () => showScene(scene + 1));
    range.addEventListener("input", () => setSplit(range.value));
    all("[data-place]").forEach(button => button.addEventListener("click", () => compare(button.dataset.place)));
    all("[data-value]").forEach(button => button.addEventListener("click", () => setSplit(button.dataset.value)));
    all("[data-shelf]").forEach(button => button.addEventListener("click", () => displayShelf(Number(button.dataset.shelf) * 4)));
    all('a[aria-haspopup="dialog"]').forEach(link => link.addEventListener("click", event => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      history.pushState({exhibition:true}, "", link.hash);
      route(true);
    }));
    get("#dismiss").addEventListener("click", dismiss);
    viewer.addEventListener("cancel", event => { event.preventDefault(); dismiss(); });
    viewer.addEventListener("click", event => {
      if (event.target !== viewer) return;
      const box = viewer.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right ||
          event.clientY < box.top || event.clientY > box.bottom) dismiss();
    });
    window.addEventListener("hashchange", () => route());
    route();
  }
  return { localize, start };
})();
