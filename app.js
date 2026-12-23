// 100% Real Data extracted directly from https://imenu.com.tw/SMOKO (2026-12-23)
const MEALS = [
  {
    id: 1779481,
    category: "健康調控餐盒",
    title: "椒鹽慢烤鱸魚餐",
    price: 160,
    protein: 38,
    kcal: 492,
    note: "台灣金目鱸魚排（魚肉可能帶刺，請細嚼慢嚥）",
    img: "assets/item_1779481.png",
    scenarios: ["daily", "lean"]
  },
  {
    id: 128212,
    category: "健康調控餐盒",
    title: "香料舒肥雞胸餐",
    price: 130,
    protein: 33,
    kcal: 459,
    note: "招牌水嫩雞胸不乾柴",
    img: "assets/item_128212.jpg",
    scenarios: ["daily", "lean"]
  },
  {
    id: 587215,
    category: "健康調控餐盒",
    title: "香拌油蔥雞胸餐",
    price: 130,
    protein: 33,
    kcal: 470,
    note: "鹹香油蔥有夠涮嘴",
    img: "assets/item_587215.jpg",
    scenarios: ["daily", "lean"]
  },
  {
    id: 323433,
    category: "健康調控餐盒",
    title: "義式香草雞腿排餐",
    price: 150,
    protein: 32,
    kcal: 535,
    note: "蒙特婁香料搭去骨雞腿",
    img: "assets/item_323433.jpg",
    scenarios: ["daily"]
  },
  {
    id: 323434,
    category: "健康調控餐盒",
    title: "椒麻燒烤雞腿排餐",
    price: 150,
    protein: 32,
    kcal: 576,
    note: "自製椒麻醬汁微麻微辣",
    img: "assets/item_323434.jpg",
    scenarios: ["daily"]
  },
  {
    id: 323435,
    category: "健康調控餐盒",
    title: "去骨厚切鮭魚餐",
    price: 185,
    protein: 31,
    kcal: 575,
    note: "天然魚油 Omega-3 滋養身心",
    img: "assets/item_323435.jpg",
    scenarios: ["daily"]
  },
  {
    id: 323436,
    category: "健康調控餐盒",
    title: "炙燒舒肥牛排餐",
    price: 195,
    protein: 30,
    kcal: 539,
    note: "低溫烹調美國嫩肩里肌牛",
    img: "assets/item_323436.jpg",
    scenarios: ["daily"]
  },
  {
    id: 128211,
    category: "健康調控餐盒",
    title: "經典蒜香豬肉餐",
    price: 120,
    protein: 25,
    kcal: 463,
    note: "經典醬油滋味鹹香超下飯（豬肉產地：丹麥）",
    img: "assets/item_128211.jpg",
    scenarios: ["daily"]
  },
  {
    id: 587214,
    category: "健康調控餐盒",
    title: "味噌胡麻豬肉餐",
    price: 120,
    protein: 25,
    kcal: 473,
    note: "日式味噌搭上美味胡麻（豬肉產地：丹麥）",
    img: "assets/item_587214.jpg",
    scenarios: ["daily"]
  },
  {
    id: 128213,
    category: "健康調控餐盒",
    title: "樂活杏鮑蔬食餐",
    price: 130,
    protein: 16,
    kcal: 436,
    note: "不吃肉也很好的方便素，特殊素食請填寫於備註",
    img: "assets/item_128213.jpg",
    scenarios: ["veggie"]
  },
  {
    id: 129093,
    category: "高蛋白餐盒",
    title: "大口肉肉餐(無飯)",
    price: 210,
    protein: 81,
    kcal: 755,
    note: "雞胸 150g + 雞腿排 150g（可選香草／椒麻）",
    img: "assets/item_129093.jpg",
    scenarios: ["heavy"]
  },
  {
    id: 273164,
    category: "高蛋白餐盒",
    title: "雙倍腿腿餐(無飯)",
    price: 210,
    protein: 72,
    kcal: 804,
    note: "雞腿排 300g（可選香草／椒麻）",
    img: "assets/item_273164.jpg",
    scenarios: ["heavy"]
  }
];

const ALACARTE = {
  mains: [
    { title: "經典蒜香豬肉", price: 60 },
    { title: "味噌胡麻豬肉", price: 60 },
    { title: "香料舒肥雞胸肉", price: 65 },
    { title: "香拌油蔥雞胸肉", price: 65 },
    { title: "樂活杏鮑菇", price: 65 },
    { title: "義式香草雞腿排", price: 85 },
    { title: "椒麻燒烤雞腿排", price: 85 },
    { title: "椒鹽慢烤鱸魚", price: 90 },
    { title: "去骨厚切鮭魚", price: 120 },
    { title: "炙燒舒肥牛排", price: 130 },
    { title: "鹽烤挪威鯖魚", price: 85, soldOut: true }
  ],
  sides: [
    { title: "高纖穀物飯", price: 20, note: "餐盒加購價 $15" },
    { title: "冷滷蛋", price: 25, note: "餐盒加購價 $20" },
    { title: "黃金地瓜", price: 40, note: "餐盒加購價 $35" },
    { title: "綜合蔬菜", price: 45, note: "餐盒加購價 $40" },
    { title: "香菇燉雞湯", price: 60, note: "雞湯、舒肥雞胸肉、白蘿蔔、香菇、枸杞（餐盒加購價 $50）" }
  ]
};

const STAPLE_STATES = {
  standard: {
    title: "標準飯量｜穩定均衡型",
    tag: "適合一般上班日・需要整天體力",
    path: "M 28 105 C 75 105, 115 62, 165 64 C 220 66, 265 92, 345 96",
    desc: "6 種雜糧飯本身就比純白飯更有嚼勁與纖維感。先吃蔬菜與主菜、最後配標準飯量，飽足感能穩穩撐到下班。"
  },
  less: {
    title: "少飯｜午後清爽專注型",
    tag: "適合下午要開會・不想昏昏欲睡",
    path: "M 28 105 C 78 105, 120 74, 170 75 C 225 76, 270 95, 345 98",
    desc: "減少一部分主食份量、保留完整蔬菜與蛋白質，吃得剛剛好不撐胃，午後思緒更清爽。"
  },
  sweetpotato: {
    title: "飯換地瓜｜原型慢釋放型",
    tag: "適合喜歡自然微甜・運動前後補給",
    path: "M 28 105 C 80 105, 122 68, 175 69 C 230 70, 275 93, 345 96",
    desc: "把雜糧飯換成整塊原型黃金地瓜，富含膳食纖維與自然甘甜，換換口味也能維持穩定的能量節奏。"
  },
  veggie: {
    title: "飯換熟菜｜極簡低碳高纖型",
    tag: "適合晚餐輕食・當天碳水已吃夠",
    path: "M 28 105 C 82 105, 125 84, 180 85 C 235 86, 280 97, 345 99",
    desc: "將主食換成雙份當季熟菜，保留完整蛋白質主菜，適合晚上吃得輕盈，或搭配加購冷滷蛋／雞湯。"
  }
};

const SCENARIO_META = {
  daily: {
    badge: "日常上班族推薦（25–33g 蛋白質）",
    headline: "一餐 25–33g，輕鬆達到日常基準",
    copy: "多數外食便當容易澱粉偏多、蛋白質偏少。日日煮夫的健康調控餐盒把主菜與配菜比例拉穩，豬肉、雞胸、雞腿、鮭魚、牛排天天換也不會膩。"
  },
  lean: {
    badge: "清爽高蛋白推薦（33–38g · 500 kcal 內）",
    headline: "熱量不到 500 kcal，蛋白質上看 38g",
    copy: "椒鹽慢烤鱸魚餐（38g / 492kcal）與兩款舒肥雞胸餐（33g / 459–470kcal）兼顧清爽口感與高蛋白質密度，是常客回購率最高的三款。"
  },
  heavy: {
    badge: "運動加量推薦（72–81g 蛋白質 · 無飯）",
    headline: "雙倍主菜份量，重訓日一盒搞定",
    copy: "大口肉肉餐（雞胸 150g＋雞腿排 150g，蛋白質 81g）與雙倍腿腿餐（雞腿排 300g，蛋白質 72g），預設無飯，把空間留給肉與蔬菜。"
  },
  veggie: {
    badge: "清爽蔬食推薦（16g 蛋白質 · 436 kcal）",
    headline: "不吃肉的日子，也能吃得豐富有層次",
    copy: "樂活杏鮑蔬食餐搭配多樣當季蔬菜與雜糧飯，屬於方便素選擇；若有特殊素食需求，下單時直接填寫在備註即可。"
  }
};

let currentCategoryFilter = "all";
let activeScenarioFilter = null;
let selectedBoardScenario = "daily";

document.querySelectorAll(".board-tab").forEach(function (btn) {
  btn.addEventListener("click", function () {
    var key = btn.dataset.board;
    document.querySelectorAll(".board-tab").forEach(function (b) {
      b.classList.toggle("active", b === btn);
      b.setAttribute("aria-selected", b === btn ? "true" : "false");
    });
    document.querySelectorAll(".board-panel").forEach(function (p) {
      p.classList.toggle("active", p.id === "panel-" + key);
    });
  });
});

document.querySelectorAll("#staplePills .pill-btn").forEach(function (btn) {
  btn.addEventListener("click", function () {
    var key = btn.dataset.staple;
    var st = STAPLE_STATES[key];
    document.querySelectorAll("#staplePills .pill-btn").forEach(function (b) {
      b.classList.toggle("active", b === btn);
    });
    document.getElementById("curveTitle").textContent = st.title;
    document.getElementById("curveTag").textContent = st.tag;
    document.getElementById("curvePath").setAttribute("d", st.path);
    document.getElementById("curveDesc").textContent = st.desc;
  });
});

function renderProteinBars() {
  var wrap = document.getElementById("proteinBars");
  var sorted = MEALS.slice().sort(function (a, b) { return b.protein - a.protein; });
  var maxP = 85;
  wrap.innerHTML = sorted.map(function (m) {
    var matched = m.scenarios.indexOf(selectedBoardScenario) !== -1;
    var pct = Math.round((m.protein / maxP) * 100);
    return (
      '<div class="p-bar-row ' + (matched ? "highlight" : "") + '" data-meal-id="' + m.id + '" title="點擊查看 ' + m.title + '">' +
        '<div class="p-bar-name">' + m.title + '</div>' +
        '<div class="p-bar-track"><div class="p-bar-fill" style="width:' + pct + '%"></div></div>' +
        '<div class="p-bar-val">' + m.protein + 'g</div>' +
      '</div>'
    );
  }).join("");

  wrap.querySelectorAll(".p-bar-row").forEach(function (row) {
    row.addEventListener("click", function () { openModal(Number(row.dataset.mealId)); });
  });

  var meta = SCENARIO_META[selectedBoardScenario];
  document.getElementById("scenarioBadge").textContent = meta.badge;
  document.getElementById("scenarioHeadline").textContent = meta.headline;
  document.getElementById("scenarioCopy").textContent = meta.copy;
}

document.querySelectorAll("#proteinScenarios .scenario-btn").forEach(function (btn) {
  btn.addEventListener("click", function () {
    selectedBoardScenario = btn.dataset.scenario;
    document.querySelectorAll("#proteinScenarios .scenario-btn").forEach(function (b) {
      b.classList.toggle("active", b === btn);
    });
    renderProteinBars();
  });
});

document.getElementById("applyScenarioToMenu").addEventListener("click", function () {
  activeScenarioFilter = selectedBoardScenario;
  currentCategoryFilter = "all";
  updateFilterTabUI();
  renderMenu();
  document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
});

function initComboBuilder() {
  var mealSel = document.getElementById("comboMeal");
  mealSel.innerHTML = MEALS.map(function (m) {
    return '<option value="' + m.id + '">' + m.title + '（$' + m.price + '｜蛋白質 ' + m.protein + 'g）</option>';
  }).join("");
  mealSel.value = "128212";

  function update() {
    var meal = MEALS.find(function (m) { return m.id === Number(mealSel.value); }) || MEALS[0];
    var staple = document.getElementById("comboStaple").value;
    var parts = document.getElementById("comboAddon").value.split("|");
    var addonPrice = Number(parts[0]);
    var addonName = parts[1];
    var total = meal.price + addonPrice;
    var isNoRice = meal.category === "高蛋白餐盒";
    document.getElementById("comboStaple").disabled = isNoRice;
    var stapleLabel = isNoRice ? "無飯餐盒" : staple;
    var addonLabel = addonPrice > 0 ? " ＋ " + addonName : "";
    document.getElementById("comboNut").textContent =
      "餐盒基準：蛋白質 " + meal.protein + "g / " + meal.kcal + "kcal" + (addonPrice > 0 ? "（不含加購項目）" : "");
    document.getElementById("comboLabel").textContent = meal.title + "・" + stapleLabel + addonLabel;
    document.getElementById("comboPrice").textContent = "$" + total;
  }

  ["comboMeal", "comboStaple", "comboAddon"].forEach(function (id) {
    document.getElementById(id).addEventListener("change", update);
  });
  update();
}

function updateFilterTabUI() {
  document.querySelectorAll("#menuFilterTabs .filter-tab").forEach(function (t) {
    t.classList.toggle("active", t.dataset.filter === currentCategoryFilter);
  });
}

function renderMenu() {
  var mealGrid = document.getElementById("mealGrid");
  var alacarteGrid = document.getElementById("alacarteGrid");
  var banner = document.getElementById("activeBoardBanner");

  if (currentCategoryFilter === "alacarte") {
    mealGrid.style.display = "none";
    alacarteGrid.style.display = "grid";
    banner.classList.remove("show");
    alacarteGrid.innerHTML =
      '<div class="simple-group">' +
        '<h3>單點主食（11 項）</h3>' +
        '<p class="sub">想多補一份蛋白質，可直接單點主菜。實際供應以系統即時狀態為準。</p>' +
        ALACARTE.mains.map(function (it) {
          return (
            '<div class="simple-row">' +
              '<span>' + it.title + (it.soldOut ? '<span class="sold-tag">目前售完</span>' : '') + '</span>' +
              '<strong style="color:' + (it.soldOut ? 'var(--ink-light)' : 'var(--forest)') + ';">$' + it.price + '</strong>' +
            '</div>'
          );
        }).join("") +
      '</div>' +
      '<div class="simple-group">' +
        '<h3>其他單品（5 項）</h3>' +
        '<p class="sub">此處為單點原價；點餐盒時在系統內加購可享餐盒優惠價。</p>' +
        ALACARTE.sides.map(function (it) {
          return (
            '<div class="simple-row">' +
              '<div><div>' + it.title + '</div>' +
              (it.note ? '<div style="font-size:12px;color:var(--ink-light);">' + it.note + '</div>' : '') +
              '</div>' +
              '<strong style="color:var(--forest);white-space:nowrap;">$' + it.price + '</strong>' +
            '</div>'
          );
        }).join("") +
      '</div>';
    return;
  }

  mealGrid.style.display = "grid";
  alacarteGrid.style.display = "none";

  var items = MEALS;
  if (currentCategoryFilter !== "all") {
    items = items.filter(function (m) { return m.category === currentCategoryFilter; });
  }
  if (activeScenarioFilter) {
    items = items.filter(function (m) { return m.scenarios.indexOf(activeScenarioFilter) !== -1; });
    banner.classList.add("show");
    document.getElementById("activeBoardText").textContent =
      "目前依飲食看板篩選：" + SCENARIO_META[activeScenarioFilter].badge + "（共 " + items.length + " 款）";
  } else {
    banner.classList.remove("show");
  }

  mealGrid.innerHTML = items.map(function (m) {
    return (
      '<article class="meal-card ' + (activeScenarioFilter ? "matched" : "") + '" data-meal-id="' + m.id + '">' +
        '<div class="meal-img-wrap">' +
          '<img src="' + m.img + '" alt="' + m.title + ' 實拍" loading="lazy" />' +
          '<span class="meal-cat-badge">' + m.category + '</span>' +
        '</div>' +
        '<div class="meal-body">' +
          '<div class="meal-top">' +
            '<h3 class="meal-title">' + m.title + '</h3>' +
            '<span class="meal-price">$' + m.price + '</span>' +
          '</div>' +
          '<div class="meal-macros">' +
            '<span class="macro-chip">蛋白質 ' + m.protein + 'g</span>' +
            '<span class="macro-chip kcal">' + m.kcal + ' kcal</span>' +
          '</div>' +
          '<p class="meal-desc">' + m.note + '</p>' +
          '<div class="meal-foot">' +
            '<span>' + (m.category === "健康調控餐盒" ? "主食可免費客製" : "雙倍主菜・無飯") + '</span>' +
            '<span class="cta-text">查看與下單 →</span>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }).join("");

  mealGrid.querySelectorAll(".meal-card").forEach(function (card) {
    card.addEventListener("click", function () { openModal(Number(card.dataset.mealId)); });
  });
}

document.querySelectorAll("#menuFilterTabs .filter-tab").forEach(function (tab) {
  tab.addEventListener("click", function () {
    currentCategoryFilter = tab.dataset.filter;
    activeScenarioFilter = null;
    updateFilterTabUI();
    renderMenu();
  });
});

document.getElementById("clearBoardFilter").addEventListener("click", function () {
  activeScenarioFilter = null;
  renderMenu();
});

var modal = document.getElementById("mealModal");
function openModal(id) {
  var m = MEALS.find(function (x) { return x.id === id; });
  if (!m) return;
  document.getElementById("modalImg").src = m.img;
  document.getElementById("modalImg").alt = m.title;
  document.getElementById("modalCat").textContent = m.category;
  document.getElementById("modalTitle").textContent = m.title;
  document.getElementById("modalPrice").textContent = "$" + m.price;
  document.getElementById("modalMacros").innerHTML =
    '<span class="macro-chip">蛋白質 ' + m.protein + 'g</span>' +
    '<span class="macro-chip kcal">' + m.kcal + ' kcal</span>';
  document.getElementById("modalDesc").textContent = m.note;
  document.getElementById("modalOptionsBox").style.display = m.category === "健康調控餐盒" ? "block" : "none";
  modal.classList.add("open");
}

document.getElementById("modalClose").addEventListener("click", function () { modal.classList.remove("open"); });
modal.addEventListener("click", function (e) { if (e.target === modal) modal.classList.remove("open"); });
document.addEventListener("keydown", function (e) { if (e.key === "Escape") modal.classList.remove("open"); });

renderProteinBars();
initComboBuilder();
renderMenu();
