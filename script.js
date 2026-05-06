const data = {
  main: [
    [
      "北京烤鸭",
      98,
      "外皮酥脆，鸭肉鲜嫩，搭配薄饼与甜面酱。",
      ["鸭肉", "薄饼", "黄瓜", "葱丝", "甜面酱"],
    ],
    [
      "宫保鸡丁",
      58,
      "鸡肉鲜嫩，花生香脆，酸甜微辣。",
      ["鸡肉", "花生", "干辣椒", "黄瓜", "特制酱汁"],
    ],
    [
      "麻婆豆腐",
      42,
      "麻辣鲜香，豆腐嫩滑，味道浓郁。",
      ["豆腐", "牛肉末", "花椒", "辣椒", "豆瓣酱"],
    ],
    [
      "糖醋里脊",
      56,
      "外酥里嫩，酸甜可口，色泽红亮。",
      ["猪里脊", "番茄酱", "白糖", "米醋", "芝麻"],
    ],
    [
      "黑椒牛柳",
      78,
      "牛肉鲜嫩，黑椒香气浓郁。",
      ["牛柳", "黑胡椒", "洋葱", "青椒", "酱油"],
    ],
    [
      "蒜蓉蒸虾",
      88,
      "鲜虾清甜，蒜香浓郁，口感爽弹。",
      ["鲜虾", "蒜蓉", "粉丝", "葱花", "蒸鱼豉油"],
    ],
    [
      "鱼香肉丝",
      52,
      "酸甜咸辣平衡，经典川味家常菜。",
      ["猪肉", "木耳", "胡萝卜", "青椒", "鱼香酱"],
    ],
    [
      "红烧肉",
      68,
      "肥而不腻，酱香浓厚，入口软糯。",
      ["五花肉", "冰糖", "酱油", "八角", "姜片"],
    ],
    [
      "水煮牛肉",
      76,
      "麻辣鲜香，牛肉滑嫩，汤汁浓烈。",
      ["牛肉", "豆芽", "辣椒", "花椒", "豆瓣酱"],
    ],
    [
      "清蒸鲈鱼",
      86,
      "鱼肉鲜嫩，味道清淡鲜美。",
      ["鲈鱼", "姜丝", "葱丝", "蒸鱼豉油", "香油"],
    ],
    [
      "辣子鸡",
      62,
      "鸡块酥香，辣椒香味十足。",
      ["鸡肉", "干辣椒", "花椒", "芝麻", "葱姜"],
    ],
    [
      "香菇青菜",
      36,
      "清爽健康，香菇鲜香，青菜脆嫩。",
      ["青菜", "香菇", "蒜", "蚝油", "盐"],
    ],
    [
      "梅菜扣肉",
      72,
      "肉质软糯，梅菜咸香入味。",
      ["五花肉", "梅菜", "酱油", "姜", "料酒"],
    ],
    [
      "孜然羊肉",
      80,
      "羊肉鲜香，孜然味浓，口感丰富。",
      ["羊肉", "孜然", "洋葱", "辣椒粉", "香菜"],
    ],
    [
      "葱爆牛肉",
      70,
      "葱香浓郁，牛肉嫩滑。",
      ["牛肉", "大葱", "酱油", "姜", "料酒"],
    ],
    [
      "干锅花菜",
      45,
      "花菜爽脆，香辣下饭。",
      ["花菜", "五花肉", "辣椒", "蒜", "豆瓣酱"],
    ],
    [
      "椒盐排骨",
      66,
      "外酥里嫩，椒盐香气诱人。",
      ["排骨", "椒盐", "蒜末", "面粉", "葱花"],
    ],
    [
      "三杯鸡",
      64,
      "酱香浓郁，鸡肉鲜嫩，九层塔清香。",
      ["鸡肉", "酱油", "米酒", "麻油", "九层塔"],
    ],
    [
      "回锅肉",
      55,
      "肉片焦香，蒜苗清香，酱味浓厚。",
      ["五花肉", "蒜苗", "豆瓣酱", "辣椒", "姜片"],
    ],
    [
      "蚝油生菜",
      34,
      "清爽脆嫩，蚝油鲜香。",
      ["生菜", "蚝油", "蒜蓉", "酱油", "白糖"],
    ],
  ],
  noodle: [
    [
      "牛肉拉面",
      48,
      "面条劲道，牛肉汤浓郁鲜香。",
      ["拉面", "牛肉", "香菜", "萝卜", "牛骨汤"],
    ],
    [
      "担担面",
      38,
      "芝麻香浓，微辣开胃。",
      ["面条", "肉末", "芝麻酱", "花生", "辣油"],
    ],
    [
      "海鲜炒面",
      52,
      "海鲜鲜美，面条香气十足。",
      ["面条", "虾仁", "鱿鱼", "青菜", "酱油"],
    ],
    [
      "番茄鸡蛋面",
      35,
      "酸甜清爽，简单温暖。",
      ["面条", "番茄", "鸡蛋", "葱花", "高汤"],
    ],
    [
      "炸酱面",
      40,
      "酱香浓郁，配菜爽脆。",
      ["面条", "黄豆酱", "猪肉末", "黄瓜", "豆芽"],
    ],
    [
      "葱油拌面",
      32,
      "葱香扑鼻，口感顺滑。",
      ["面条", "葱油", "酱油", "白糖", "芝麻"],
    ],
    [
      "重庆小面",
      36,
      "麻辣鲜香，味道直接浓烈。",
      ["面条", "辣油", "花椒", "花生", "青菜"],
    ],
    [
      "酸辣粉",
      34,
      "酸辣开胃，粉条爽滑。",
      ["红薯粉", "醋", "辣椒", "花生", "香菜"],
    ],
    [
      "阳春面",
      28,
      "清淡鲜香，汤面经典。",
      ["面条", "猪油", "葱花", "酱油", "清汤"],
    ],
    [
      "鸡丝凉面",
      39,
      "清爽微辣，适合夏季。",
      ["面条", "鸡丝", "黄瓜", "芝麻酱", "辣油"],
    ],
    [
      "虾仁云吞面",
      50,
      "云吞鲜美，汤底清香。",
      ["面条", "虾仁", "猪肉", "云吞皮", "高汤"],
    ],
    [
      "牛腩面",
      54,
      "牛腩软烂，汤汁浓厚。",
      ["面条", "牛腩", "萝卜", "八角", "酱油"],
    ],
    [
      "麻酱宽面",
      37,
      "麻酱浓郁，宽面筋道。",
      ["宽面", "芝麻酱", "黄瓜", "蒜水", "辣椒油"],
    ],
    [
      "刀削面",
      43,
      "面片厚实，汤味鲜香。",
      ["刀削面", "牛肉汤", "青菜", "香菜", "辣椒"],
    ],
    [
      "酸菜肉丝面",
      41,
      "酸菜开胃，肉丝鲜嫩。",
      ["面条", "酸菜", "猪肉丝", "葱姜", "高汤"],
    ],
    [
      "香辣牛肉拌面",
      46,
      "香辣浓郁，牛肉入味。",
      ["面条", "牛肉", "辣椒酱", "花生", "香菜"],
    ],
    [
      "鸡汤面",
      36,
      "汤底清甜，温暖舒服。",
      ["面条", "鸡汤", "鸡肉", "青菜", "葱花"],
    ],
    [
      "蘑菇素面",
      34,
      "菌菇鲜香，健康清淡。",
      ["面条", "蘑菇", "青菜", "高汤", "蒜"],
    ],
    [
      "叉烧拌面",
      49,
      "叉烧香甜，面条弹牙。",
      ["面条", "叉烧", "青菜", "酱油", "芝麻"],
    ],
    [
      "麻辣米线",
      39,
      "米线爽滑，麻辣过瘾。",
      ["米线", "辣汤", "豆芽", "香菜", "花生"],
    ],
  ],
  soup: [
    [
      "云吞汤",
      36,
      "云吞鲜嫩，汤底清爽。",
      ["云吞", "虾仁", "猪肉", "紫菜", "高汤"],
    ],
    [
      "酸辣汤",
      32,
      "酸香开胃，微辣暖身。",
      ["豆腐", "木耳", "鸡蛋", "醋", "胡椒"],
    ],
    [
      "冬瓜排骨汤",
      45,
      "清甜滋润，排骨软嫩。",
      ["冬瓜", "排骨", "姜片", "葱", "盐"],
    ],
    [
      "番茄牛腩汤",
      52,
      "酸甜浓郁，牛腩软烂。",
      ["番茄", "牛腩", "洋葱", "胡萝卜", "香料"],
    ],
    [
      "紫菜蛋花汤",
      24,
      "清淡鲜美，简单舒服。",
      ["紫菜", "鸡蛋", "葱花", "高汤", "盐"],
    ],
    [
      "玉米鸡汤",
      42,
      "汤味清甜，鸡肉鲜嫩。",
      ["玉米", "鸡肉", "胡萝卜", "姜", "红枣"],
    ],
    [
      "菌菇汤",
      38,
      "多种菌菇熬制，鲜味自然。",
      ["香菇", "金针菇", "平菇", "豆腐", "高汤"],
    ],
    [
      "海鲜豆腐汤",
      48,
      "海鲜鲜甜，豆腐嫩滑。",
      ["虾仁", "豆腐", "蛤蜊", "葱", "高汤"],
    ],
    [
      "萝卜牛骨汤",
      50,
      "牛骨汤浓，萝卜清甜。",
      ["牛骨", "白萝卜", "姜", "香菜", "盐"],
    ],
    [
      "银耳莲子汤",
      30,
      "清甜润口，适合餐后。",
      ["银耳", "莲子", "红枣", "冰糖", "枸杞"],
    ],
    [
      "酸菜鱼汤",
      58,
      "酸辣鲜香，鱼片嫩滑。",
      ["鱼片", "酸菜", "辣椒", "花椒", "高汤"],
    ],
    [
      "竹荪鸡汤",
      56,
      "汤色清亮，香气优雅。",
      ["竹荪", "鸡肉", "红枣", "姜片", "枸杞"],
    ],
    [
      "山药排骨汤",
      46,
      "山药绵软，汤味温和。",
      ["山药", "排骨", "姜", "葱", "盐"],
    ],
    [
      "豆腐青菜汤",
      26,
      "清爽低脂，口感柔和。",
      ["豆腐", "青菜", "高汤", "葱花", "盐"],
    ],
    [
      "莲藕排骨汤",
      48,
      "莲藕清甜，排骨香浓。",
      ["莲藕", "排骨", "花生", "姜", "盐"],
    ],
    [
      "胡辣汤",
      35,
      "香辣浓稠，早餐经典。",
      ["牛肉", "粉条", "木耳", "胡椒", "面筋"],
    ],
    [
      "鱼丸汤",
      33,
      "鱼丸弹牙，汤底清鲜。",
      ["鱼丸", "青菜", "紫菜", "葱花", "高汤"],
    ],
    [
      "南瓜浓汤",
      31,
      "南瓜香甜，口感细腻。",
      ["南瓜", "奶油", "洋葱", "高汤", "黑胡椒"],
    ],
    [
      "苦瓜排骨汤",
      44,
      "清爽回甘，营养健康。",
      ["苦瓜", "排骨", "黄豆", "姜片", "盐"],
    ],
    [
      "西湖牛肉羹",
      39,
      "羹汤细腻，牛肉鲜香。",
      ["牛肉末", "蛋清", "香菇", "香菜", "淀粉"],
    ],
  ],
  dessert: [
    [
      "芒果布丁",
      28,
      "芒果香甜，口感柔滑。",
      ["芒果", "牛奶", "奶油", "吉利丁", "白糖"],
    ],
    [
      "芝麻汤圆",
      26,
      "软糯香甜，黑芝麻馅浓郁。",
      ["糯米粉", "黑芝麻", "白糖", "黄油", "清水"],
    ],
    [
      "红豆糯米糕",
      30,
      "红豆绵密，糯米香软。",
      ["红豆", "糯米", "白糖", "椰蓉", "牛奶"],
    ],
    [
      "桂花奶冻",
      32,
      "奶香细腻，桂花清香。",
      ["牛奶", "桂花蜜", "奶油", "吉利丁", "白糖"],
    ],
    [
      "杨枝甘露",
      35,
      "芒果椰香，西柚清爽。",
      ["芒果", "西柚", "椰奶", "西米", "淡奶"],
    ],
    [
      "椰汁西米露",
      27,
      "椰香浓郁，西米弹润。",
      ["椰奶", "西米", "白糖", "牛奶", "芒果"],
    ],
    [
      "冰糖雪梨",
      25,
      "清甜润口，温和舒适。",
      ["雪梨", "冰糖", "银耳", "枸杞", "清水"],
    ],
    [
      "绿豆糕",
      24,
      "清香细腻，甜度适中。",
      ["绿豆", "黄油", "白糖", "麦芽糖", "牛奶"],
    ],
    [
      "蛋黄酥",
      33,
      "外皮酥香，内馅丰富。",
      ["面粉", "咸蛋黄", "红豆沙", "黄油", "芝麻"],
    ],
    [
      "红糖糍粑",
      29,
      "外酥里糯，红糖香浓。",
      ["糯米", "红糖", "黄豆粉", "芝麻", "清水"],
    ],
    [
      "杏仁豆腐",
      28,
      "杏仁清香，口感冰凉嫩滑。",
      ["杏仁粉", "牛奶", "琼脂", "白糖", "桂花"],
    ],
    [
      "桃胶银耳羹",
      36,
      "清甜滋润，口感丰富。",
      ["桃胶", "银耳", "红枣", "冰糖", "枸杞"],
    ],
  ],
  drink: [
    [
      "茉莉花茶",
      18,
      "茶香清雅，入口柔和。",
      ["茉莉花", "绿茶", "热水", "冰糖"],
    ],
    ["冰柠檬茶", 22, "酸甜清爽，冰凉解腻。", ["红茶", "柠檬", "蜂蜜", "冰块"]],
    [
      "桂花乌龙",
      24,
      "乌龙浓香，桂花回甜。",
      ["乌龙茶", "桂花", "热水", "蜂蜜"],
    ],
    [
      "西瓜气泡水",
      26,
      "果香清新，气泡轻盈。",
      ["西瓜汁", "气泡水", "薄荷", "冰块"],
    ],
    [
      "蜂蜜柚子茶",
      23,
      "柚香浓郁，酸甜温润。",
      ["柚子酱", "蜂蜜", "温水", "柠檬"],
    ],
    ["珍珠奶茶", 28, "奶香浓郁，珍珠软弹。", ["红茶", "牛奶", "珍珠", "黑糖"]],
    ["酸梅汤", 20, "酸甜开胃，传统饮品。", ["乌梅", "山楂", "甘草", "冰糖"]],
    ["椰子水", 25, "清甜自然，口感清爽。", ["椰子水", "冰块", "薄荷"]],
    ["荔枝冰茶", 27, "荔枝香甜，茶味清爽。", ["荔枝", "红茶", "冰块", "蜂蜜"]],
    ["芒果冰沙", 30, "芒果浓郁，冰爽细腻。", ["芒果", "牛奶", "冰块", "白糖"]],
    ["草莓奶昔", 31, "草莓香甜，奶味柔和。", ["草莓", "牛奶", "奶油", "冰块"]],
    [
      "青柠苏打",
      24,
      "酸爽清新，气泡丰富。",
      ["青柠", "苏打水", "薄荷", "冰块"],
    ],
    ["红枣姜茶", 22, "温暖香甜，适合冷天。", ["红枣", "姜片", "红糖", "热水"]],
    [
      "乌龙奶盖",
      29,
      "茶香浓厚，奶盖绵密。",
      ["乌龙茶", "奶盖", "牛奶", "海盐"],
    ],
    [
      "百香果茶",
      26,
      "酸甜热带风味，清爽开胃。",
      ["百香果", "绿茶", "蜂蜜", "冰块"],
    ],
  ],
};

const imageMap = {
  main: [
    "https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1617093727343-374698b1b08d?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80",
  ],
  noodle: [
    "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=900&q=80",
  ],
  soup: [
    "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1604152135912-04a022e23696?auto=format&fit=crop&w=900&q=80",
  ],
  dessert: [
    "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=80",
  ],
  drink: [
    "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=900&q=80",
  ],
};

const dishes = Object.entries(data).flatMap(([category, items]) =>
  items.map((item, index) => ({
    name: item[0],
    category,
    price: item[1],
    desc: item[2],
    ingredients: item[3],
    image: imageMap[category][index % imageMap[category].length],
  })),
);

const menuGrid = document.getElementById("menuGrid");
const filters = document.querySelectorAll(".filter");
const cartBtn = document.querySelector(".cart-btn");
const cartPanel = document.getElementById("cartPanel");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const totalPrice = document.getElementById("totalPrice");
const dishModal = document.getElementById("dishModal");
const modalClose = document.getElementById("modalClose");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalIngredients = document.getElementById("modalIngredients");
const modalPrice = document.getElementById("modalPrice");

let cart = [];

function showMenu(category = "all") {
  menuGrid.innerHTML = "";

  const filteredDishes =
    category === "all"
      ? dishes
      : dishes.filter((dish) => dish.category === category);

  filteredDishes.forEach((dish) => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${dish.image}" alt="${dish.name}">
      <div class="card-body">
        <h3>${dish.name}</h3>
        <p>${dish.desc}</p>
        <div class="card-bottom">
          <span class="price">¥${dish.price}</span>
          <button class="add-btn" onclick="event.stopPropagation(); addToCart('${dish.name}')">加入订单</button>
        </div>
      </div>
    `;

    card.addEventListener("click", () => openDishModal(dish.name));
    menuGrid.appendChild(card);
  });
}

function openDishModal(name) {
  const dish = dishes.find((item) => item.name === name);

  modalImage.src = dish.image;
  modalTitle.textContent = dish.name;
  modalDesc.textContent = dish.desc;
  modalPrice.textContent = `¥${dish.price}`;
  modalIngredients.innerHTML = "";

  dish.ingredients.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    modalIngredients.appendChild(li);
  });

  dishModal.classList.add("active");
}

function addToCart(name) {
  const dish = dishes.find((item) => item.name === name);
  const existingItem = cart.find((item) => item.name === name);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({ ...dish, quantity: 1 });
  }

  updateCart();
}

function removeFromCart(name) {
  cart = cart.filter((item) => item.name !== name);
  updateCart();
}

function increaseQuantity(name) {
  const item = cart.find((item) => item.name === name);
  item.quantity++;
  updateCart();
}

function decreaseQuantity(name) {
  const item = cart.find((item) => item.name === name);

  if (item.quantity > 1) {
    item.quantity--;
  } else {
    removeFromCart(name);
  }

  updateCart();
}

function updateCart() {
  cartItems.innerHTML = "";

  if (cart.length === 0) {
    cartItems.innerHTML = `<p class="empty-cart">您的订单为空</p>`;
  }

  cart.forEach((item) => {
    const div = document.createElement("div");
    div.className = "cart-item";

    div.innerHTML = `
      <div class="cart-item-top">
        <div>
          <h4>${item.name}</h4>
          <p>¥${item.price} × ${item.quantity}</p>
        </div>
        <strong>¥${item.price * item.quantity}</strong>
      </div>
      <div class="cart-actions">
        <button class="qty-btn" onclick="decreaseQuantity('${item.name}')">-</button>
        <span>${item.quantity}</span>
        <button class="qty-btn" onclick="increaseQuantity('${item.name}')">+</button>
        <button class="remove-btn" onclick="removeFromCart('${item.name}')">删除</button>
      </div>
    `;

    cartItems.appendChild(div);
  });

  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  cartCount.textContent = count;
  totalPrice.textContent = `¥${total}`;
}

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    showMenu(button.dataset.category);
  });
});

cartBtn.addEventListener("click", () => {
  cartPanel.classList.add("active");
});

closeCart.addEventListener("click", () => {
  cartPanel.classList.remove("active");
});

modalClose.addEventListener("click", () => {
  dishModal.classList.remove("active");
});

dishModal.addEventListener("click", (e) => {
  if (e.target === dishModal) {
    dishModal.classList.remove("active");
  }
});

showMenu();
updateCart();
const orderTypes = document.querySelectorAll(".order-type");
const distanceBox = document.getElementById("distanceBox");
const distanceInput = document.getElementById("distanceInput");
const payBtn = document.getElementById("payBtn");
const timeResult = document.getElementById("timeResult");

let orderType = "restaurant";

orderTypes.forEach((button) => {
  button.addEventListener("click", () => {
    orderTypes.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    orderType = button.dataset.type;

    if (orderType === "delivery") {
      distanceBox.classList.add("active");
    } else {
      distanceBox.classList.remove("active");
    }

    timeResult.innerHTML = "";
  });
});

payBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    timeResult.innerHTML = "请先选择菜品。";
    return;
  }

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cookingTime = 15 + totalItems * 3;

  if (orderType === "restaurant") {
    timeResult.innerHTML = `支付成功！您的菜品将在大约 ${cookingTime} 分钟后准备好，可在餐厅享用。`;
  }

  if (orderType === "takeaway") {
    timeResult.innerHTML = `支付成功！您的打包订单将在大约 ${cookingTime} 分钟后准备好。`;
  }

  if (orderType === "delivery") {
    const distance = Number(distanceInput.value);
    const deliveryTime = Math.ceil(distance * 6 + 10);
    const totalTime = cookingTime + deliveryTime;

    timeResult.innerHTML = `支付成功！做菜时间约 ${cookingTime} 分钟，配送时间约 ${deliveryTime} 分钟，总预计 ${totalTime} 分钟送达。`;
  }
});
