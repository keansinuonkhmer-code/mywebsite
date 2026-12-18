const FALLBACK_IMAGE = "car.jpg";
const CART_KEY = "cartCars";
const SAVED_KEY = "savedCars";
const THEME_KEY = "theme";

const cars = [
  {
    name: "BMW M4",
    price: "$70,000",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70",
    desc: "Luxury sports car with strong engine."
  },
  {
    name: "Toyota Camry",
    price: "$25,000",
    image: "https://th.bing.com/th/id/OIP.yhym-S3Rp1nGXKMXWiQ5qgHaE8?w=208&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3",
    desc: "Reliable and comfortable sedan."
  },
  {
    name: "Ford Mustang",
    price: "$55,000",
    image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c",
    desc: "Classic American muscle car."
  },
  {
    name: "Honda Civic",
    price: "$22,000",
    image: "https://images.unsplash.com/photo-1502877338535-766e1452684a",
    desc: "Compact car known for reliability."
  },
  {
    name: "Audi A4",
    price: "$40,000",
    image: "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d",
    desc: "Luxury sedan with advanced technology."
  },
  {
    name: "Toyota Highlander Prado 2024",
    price: "$35,000",
    image: "https://static0.carbuzzimages.com/wordpress/wp-content/uploads/2024/11/2024-toyota-grand-highlander.jpg",
    desc: "A spacious and capable SUV for all terrains."
  },
  {
    name: "Toyota RAV4 GR Sport 2024",
    price: "$30,000",
    image: "https://www.tuningblog.eu/wp-content/uploads/2023/10/Toyota-RAV4-GR-Sport-2024-Tuning-SUV-3.jpg",
    desc: "Sporty version of the popular RAV4 SUV."
  },
  {
    name: "Toyota Prius (2024)",
    price: "$28,000",
    image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhkwnboKcKRGmDKNI4YHc0KP4W-VO2EVxLZddgw0YzPrbowM87QRN56bsAum-rxafxRHj3T1xtO1KY8nJ--Dgwj3vAM_xO7JIzlmhJlzvLdsTuhiXJYedQyHCuiVHEnBEyMobW8mFypdJCWXnBX2rLNJgYr_kV7YU6pmCk3T8ORiOcgvKG71mvTKFaY/s2560/Toyota-Prius-2024-PHEV%20(4).jpg",
    desc: "A fuel-efficient hybrid sedan."
  },
  {
    name: "Bmw Car Hd 100+] 1920x1080 Bmw",
    price: "$60,000",
    image: "https://www.motortrend.com/uploads/2023/09/002-2024-BMW-i5-front-three-quarters-in-action.jpg",
    desc: "A high-performance electric sedan from BMW."
  },
  {
    name: "Acura Cars",
    price: "$45,000",
    image: "https://images.autotrader.com/resize/1200x630/ps-vehicle-media/a57fc397-3976-4339-87e0-844f04acb0ef.JPG",
    desc: "Luxury vehicles from Acura with advanced features."
  },
  {
    name: "2025 Alfa Romeo Stelvio",
    price: "$50,000",
    image: "https://www.clubalfa.it/en/assets/media/2024/03/New-Alfa-Romeo-Stelvio-render-1-1.jpg",
    desc: "A stylish and sporty SUV from Alfa Romeo."
  },
  {
    name: "Alpine A110 R Review (2023) | Autocar",
    price: "$70,000",
    image: "https://www.autocar.co.uk/sites/autocar.co.uk/files/alpine-a110r-first-drive-2023-01-front-tracking.jpg",
    desc: "A lightweight sports car with excellent handling."
  },
  {
    name: "2024 Aston Martin DBX Review",
    price: "$180,000",
    image: "https://www.motortrend.com/uploads/2024/02/2025-Aston-Martin-Vantage-V-8-12.png?w=768&width=768&q=75&format=webp",
    desc: "A luxurious and powerful SUV from Aston Martin."
  },
  {
    name: "Modelos Audi 2024",
    price: "$40,000",
    image: "https://www.motortrend.com/uploads/2022/12/2024-audi-q8-etron-drive-motion-lead-image.jpg",
    desc: "A range of vehicles from Audi with cutting-edge technology."
  },
  {
    name: "New Bentley Flying Spur Speed debuts with 782hp hybrid V8",
    price: "$300,000",
    image: "https://www.motoringresearch.com/wp-content/uploads/2024/09/001-Bentley-Flying-Spur-Speed-Hybrid.jpg",
    desc: "A luxurious and powerful SUV from Bentley."
  },
  {
    name: "Borgward Isabella: sports car concept, electric SUV reality | CAR Magazine",
    price: "$35,000",
    image: "https://car-images.bauersecure.com/pagefiles/76172/14-borgward-suv.jpg",
    desc: "A lightweight sports car with excellent handling."
  },
  {
    name: "Bugatti | CarBuzz",
    price: "$2,000,000",
    image: "https://static0.carbuzzimages.com/wordpress/wp-content/uploads/2024/06/embargo-bugatti-world-premiere-presskit-images-26-1.jpg",
    desc: "A high-performance hypercar from Bugatti."
  },
  {
    name: "Bugatti Revealed Two More Bespoke Sur Mesure Creations Inspired By ...",
    price: "$2,500,000",
    image: "https://www.supercars.net/blog/wp-content/uploads/2022/04/05_bugatti_vagues-de-lumiere-scaled-1-2048x1366.jpg",
    desc: "Two more bespoke creations from Bugatti."
  },
  {
    name: "Cool Cars 2019 Bugatti Chiron",
    price: "$3,000,000",
    image: "https://i.pinimg.com/originals/0a/4e/6c/0a4e6cde88340556ec6cc44a118bff92.jpg",
    desc: "A high-performance hypercar from Bugatti."
  },
  {
    name: "Dealer Sells Low-Mileage Bugatti Chiron for Under MSRP, Are Hypercars ...",
    price: "$2,800,000",
    image: "https://s1.cdn.autoevolution.com/images/news/gallery/dealer-sells-low-mileage-bugatti-chiron-for-under-msrp-are-hypercars-getting-cheaper-too_20.jpg",
    desc: "A low-mileage Bugatti Chiron being sold for under MSRP."
  },
  {
    name: "BMW i8 Review 2026 | Top Gear",
    price: "$150,000",
    image: "https://www.topgear.com/sites/default/files/cars-car/carousel/2018/04/p90301922_highres.jpg",
    desc: "A futuristic hybrid sports car from BMW."
  },
  {
    name: "Bmw I8 2020 Black",
    price: "$140,000",
    image: "https://wheelsboutique.com/wp-content/uploads/2018/09/bmw-i8-on-hre-p101-black-out_24504350070_o-1.jpg",
    desc: "A sleek and stylish hybrid sports car from BMW."
  },
  {
    name: "2017 BMW i8 | Consumer Guide Auto",
    price: "$120,000",
    image: "https://consumerguide.com/wp-content/uploads/2018/07/screen-shot-2018-07-11-at-5.18.30-pm.png",
    desc: "A classic hybrid sports car from BMW."
  },
  {
    name: "400-Mile 2014 BMW i8 for sale",
    price: "$100,000",
    image: "https://bringatrailer.com/wp-content/uploads/2019/03/2014_bmw_i8_1554913023b59d599d0e53ecfi8-21.jpg?fit=2048%2C1365",
    desc: "A low-mileage BMW i8 available for sale."
  },
  {
    name: "900+ Car design ideas in 2025 | car design, concept cars, car design sketch",
    price: "$80,000",
    image: "https://i.pinimg.com/originals/e3/7b/00/e37b0059d9b879081b1571e2e5168940.jpg",
    desc: "A collection of car design ideas for 2025."
  },
  {
    name: "Polestar Precept 2023",
    price: "$60,000",
    image: "https://i.pinimg.com/originals/9d/b3/48/9db348d21bf25a7e179e23c287f84e88.jpg",
    desc: "A futuristic electric SUV from Polestar."
  },
  {
    name: "BAIC X55 coming to Malaysia; here’s what to expect",
    price: "$25,000",
    image: "https://imgcdnblog.carbay.com/wp-content/uploads/2024/06/12153914/Untitled-design-792.jpg",
    desc: "The upcoming BAIC X55 will be available in Malaysia with modern features."
  },
  {
    name: "Beijing X55 To Be Built In SA in 2023",
    price: "$25,000",
    image: "https://img-ik.cars.co.za/news-site-za/images/2022/11/AR1O2512b_1800x1800.jpg",
    desc: "The Beijing X55 will be built in South Africa in 2023."
  },
  {
    name: "Xiaomi SU7",
    price: "$30,000",
    image: "https://c.ndtvimg.com/2024-01/iurrot38_xiaomi-su7-ev_625x300_05_January_24.jpg?downsize=950:*",
    desc: "Xiaomi's first electric vehicle, the SU7, offers a blend of technology and performance."
  },
  {
    name: "BMW 7 Series",
    price: "$90,000",
    image: "https://i.ytimg.com/vi/lJYe-94wC48/sddefault.jpg",
    desc: "A luxurious sedan from BMW with advanced features."
  },
  {
    name: "2025 Ford Ranger review | CarExpert",
    price: "$35,000",
    image: "https://static.thairath.co.th/media/Dtbezn3nNUxytg04aYkeYCxUwJrsr5Unwm9P8gos9GX1D4.png",
    desc: "The 2025 Ford Ranger offers a powerful and versatile pickup truck experience."
  },
  {
    name: "2025 Toyota RAV4 review | CarExpert",
    price: "$30,000",
    image: "https://www.motortrend.com/files/67085deec30a8c000841b88a/1-2025-toyota-rav4-front-view.jpg",
    desc: "The 2025 Toyota RAV4 continues to impress with its reliability and hybrid options."
  }
];

function safeParse(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function parsePrice(value) {
  if (typeof value === "number") return Number.isFinite(value) ? value : 0;
  if (typeof value === "string") {
    const num = Number(value.replace(/[^0-9.-]/g, ""));
    return Number.isFinite(num) ? num : 0;
  }
  return 0;
}

function attachImageFallback(img, src) {
  img.src = src || FALLBACK_IMAGE;
  img.loading = "lazy";
  img.addEventListener("error", () => {
    if (!img.dataset.fallback) {
      img.dataset.fallback = "1";
      img.src = FALLBACK_IMAGE;
    }
  });
}

let cart = Array.isArray(safeParse(CART_KEY, [])) ? safeParse(CART_KEY, []) : [];
let saved = Array.isArray(safeParse(SAVED_KEY, [])) ? safeParse(SAVED_KEY, []) : [];
let currentFilter = "all";

const grid = document.getElementById("carGrid");
const modal = document.getElementById("detailModal");
const closeBtn = document.getElementById("closeBtn");
const detailImage = document.getElementById("detailImage");
const detailName = document.getElementById("detailName");
const detailPrice = document.getElementById("detailPrice");
const detailDesc = document.getElementById("detailDesc");

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const cartBtn = document.getElementById("cartBtn");
const cartPanel = document.getElementById("cartPanel");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");

const savedBtn = document.getElementById("savedBtn");
const savedPanel = document.getElementById("savedPanel");
const closeSaved = document.getElementById("closeSaved");
const savedItems = document.getElementById("savedItems");

const aboutBtn = document.getElementById("aboutBtn");
const dealsBtn = document.getElementById("dealsBtn");
const darkBtn = document.getElementById("darkBtn");
const chatBtn = document.getElementById("chatBtn");
const chatBox = document.getElementById("chatBox");

function getTotalCartQty() {
  return cart.reduce((sum, item) => sum + Math.max(1, Number(item?.qty) || 1), 0);
}

function updateCartCount() {
  cart = Array.isArray(safeParse(CART_KEY, [])) ? safeParse(CART_KEY, []) : [];
  if (cartCount) {
    cartCount.textContent = String(getTotalCartQty());
  }
}

function showCars(carList) {
  if (!grid) return;
  grid.innerHTML = "";

  carList.forEach((car) => {
    const index = cars.indexOf(car);
    const isSaved = saved.some((item) => item.name === car.name);

    const card = document.createElement("div");
    card.className = "car-card";

    const img = document.createElement("img");
    attachImageFallback(img, car.image);
    img.alt = car.name;
    img.addEventListener("click", () => openDetail(index));

    const info = document.createElement("div");
    info.className = "car-info";

    const title = document.createElement("h3");
    title.textContent = car.name;

    const priceEl = document.createElement("p");
    priceEl.textContent = car.price;

    const saveBtn = document.createElement("button");
    saveBtn.type = "button";
    saveBtn.className = `save-btn ${isSaved ? "saved" : ""}`;
    saveBtn.textContent = isSaved ? "❤️ Saved" : "🤍 Save";
    saveBtn.addEventListener("click", () => saveCar(index));

    info.append(title, priceEl, saveBtn);
    card.append(img, info);
    grid.appendChild(card);
  });
}

function openDetail(index) {
  const car = cars[index];
  if (!car || !modal) return;

  localStorage.setItem("selectedCar", JSON.stringify(car));

  attachImageFallback(detailImage, car.image);
  detailImage.alt = car.name;
  detailName.textContent = car.name;
  detailPrice.textContent = car.price;
  detailDesc.textContent = car.desc;

  const addBtn = modal.querySelector(".add-cart");
  if (addBtn) {
    addBtn.onclick = () => {
      const existingIndex = cart.findIndex(
        (item) => item?.name === car.name && String(item?.price) === String(car.price)
      );
      if (existingIndex >= 0) {
        cart[existingIndex].qty = (Number(cart[existingIndex].qty) || 1) + 1;
      } else {
        cart.push({
          name: car.name,
          price: car.price,
          image: car.image || FALLBACK_IMAGE,
          qty: 1
        });
      }
      updateCart();
      alert("Added to cart!");
    };
  }

  modal.style.display = "flex";
}

if (closeBtn && modal) {
  closeBtn.onclick = () => {
    modal.style.display = "none";
  };
}

window.addEventListener("click", (e) => {
  if (modal && e.target === modal) modal.style.display = "none";
  if (cartPanel && e.target === cartPanel) cartPanel.style.display = "none";
  if (savedPanel && e.target === savedPanel) savedPanel.style.display = "none";
});

if (savedBtn && savedPanel) {
  savedBtn.onclick = (e) => {
    e.preventDefault();
    savedPanel.style.display = "flex";
    updateSaved();
  };
}

if (closeSaved && savedPanel) {
  closeSaved.onclick = () => {
    savedPanel.style.display = "none";
  };
}

if (aboutBtn) {
  aboutBtn.onclick = (e) => {
    e.preventDefault();
    const aboutSection = document.getElementById("aboutSection");
    if (aboutSection) aboutSection.scrollIntoView({ behavior: "smooth" });
  };
}

if (dealsBtn) {
  dealsBtn.onclick = (e) => {
    e.preventDefault();
    window.location.href = "deals.html";
  };
}

function updateSaved() {
  if (!savedItems) return;
  savedItems.innerHTML = "";

  if (saved.length === 0) {
    savedItems.innerHTML = "<p>No saved cars yet.</p>";
    return;
  }

  saved.forEach((car, index) => {
    const row = document.createElement("div");
    row.className = "cart-item";

    const img = document.createElement("img");
    attachImageFallback(img, car.image);
    img.alt = car.name;

    const info = document.createElement("div");
    const h4 = document.createElement("h4");
    h4.textContent = car.name;
    const p = document.createElement("p");
    p.textContent = car.price;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "remove-btn";
    btn.textContent = "Remove";
    btn.addEventListener("click", () => removeSaved(index));

    info.append(h4, p, btn);
    row.append(img, info);
    savedItems.appendChild(row);
  });
}

function removeSaved(index) {
  saved.splice(index, 1);
  localStorage.setItem(SAVED_KEY, JSON.stringify(saved));
  updateSaved();
  applySearchAndFilter();
}

function updateCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();

  if (!cartItems || !cartTotal) return;
  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    const qty = Math.max(1, Number(item?.qty) || 1);
    const unitPrice = parsePrice(item?.price);
    total += unitPrice * qty;

    const row = document.createElement("div");
    row.className = "cart-item";

    const img = document.createElement("img");
    attachImageFallback(img, item?.image);
    img.alt = item?.name || "Car";

    const info = document.createElement("div");
    const h4 = document.createElement("h4");
    h4.textContent = item?.name || "Unnamed Car";
    const p = document.createElement("p");
    p.textContent = `$${unitPrice.toLocaleString()} × ${qty}`;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "remove-btn";
    btn.textContent = "Remove";
    btn.addEventListener("click", () => removeItem(index));

    info.append(h4, p, btn);
    row.append(img, info);
    cartItems.appendChild(row);
  });

  cartTotal.textContent = `Total: $${total.toLocaleString()}`;
}

function removeItem(index) {
  cart.splice(index, 1);
  updateCart();
}

function saveCar(index) {
  const car = cars[index];
  if (!car) return;

  const exists = saved.some((item) => item.name === car.name);
  if (exists) {
    saved = saved.filter((item) => item.name !== car.name);
  } else {
    saved.push(car);
  }

  localStorage.setItem(SAVED_KEY, JSON.stringify(saved));
  updateSaved();
  applySearchAndFilter();
}

function filterCars(type) {
  currentFilter = type;

  ["btnAll", "btnCheap", "btnExpensive"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.classList.remove("active");
  });

  if (type === "all") document.getElementById("btnAll")?.classList.add("active");
  if (type === "cheap") document.getElementById("btnCheap")?.classList.add("active");
  if (type === "expensive") document.getElementById("btnExpensive")?.classList.add("active");

  applySearchAndFilter();
}

function applySearchAndFilter() {
  const searchValue = (searchInput?.value || "").toLowerCase().trim();

  let result = cars.filter((car) => car.name.toLowerCase().includes(searchValue));

  if (currentFilter === "cheap") {
    result = result.filter((car) => parsePrice(car.price) < 30000);
  } else if (currentFilter === "expensive") {
    result = result.filter((car) => parsePrice(car.price) >= 30000);
  }

  showCars(result);
}

if (searchInput) {
  searchInput.addEventListener("keyup", applySearchAndFilter);
}
if (searchBtn) {
  searchBtn.addEventListener("click", applySearchAndFilter);
}

function applySavedTheme() {
  const savedTheme = localStorage.getItem(THEME_KEY);
  const isDark = savedTheme === "dark";
  document.body.classList.toggle("dark", isDark);
  if (darkBtn) {
    darkBtn.innerText = isDark ? "☀️ Light" : "🌙 Dark";
  }
}

if (darkBtn) {
  darkBtn.onclick = () => {
    const isDark = document.body.classList.toggle("dark");
    localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
    darkBtn.innerText = isDark ? "☀️ Light" : "🌙 Dark";
  };
}

if (chatBtn && chatBox) {
  chatBtn.onclick = () => {
    chatBox.style.display = chatBox.style.display === "block" ? "none" : "block";
  };
}

function sendMessage() {
  const input = document.getElementById("chatInput");
  const body = document.getElementById("chatBody");
  if (!input || !body) return;

  const text = input.value.trim();
  if (!text) return;

  const userDiv = document.createElement("div");
  userDiv.className = "user-msg";
  userDiv.textContent = text;
  body.appendChild(userDiv);

  const q = text.toLowerCase();
  let reply = "Sorry, I don't understand.";

  if (q.includes("hello")) reply = "Hello! Welcome to ShopCar 🚗";
  else if (q.includes("price")) reply = "Please click a car to see its price.";
  else if (q.includes("contact")) reply = "You can contact seller via Telegram.";
  else if (q.includes("deals")) reply = "Check out our latest deals on the Deals page!";
  else if (q.includes("about")) reply = "ShopCar is your one-stop destination for buying and selling cars online.";
  else if (q.includes("saved")) reply = "You can view your saved cars by clicking the Saved button.";
  else if (q.includes("cart")) reply = "You can view your cart by clicking the Cart button.";
  else if (q.includes("search")) reply = "You can search for cars using the search bar at the top.";
  else if (q.includes("filter")) reply = "You can filter cars by price using the buttons above the search bar.";
  else if (q.includes("cheap")) reply = "You can filter cars under $30,000 by clicking the Cheap button.";
  else if (q.includes("expensive")) reply = "You can filter cars $30,000 and above by clicking the Expensive button.";
  else if (q.includes("bmw")) reply = "BMW is a German luxury car manufacturer known for its performance and style.";
  else if (q.includes("toyota")) reply = "Toyota is a Japanese car manufacturer known for its reliability and affordability.";
  else if (q.includes("ford")) reply = "Ford is an American car manufacturer known for its trucks and muscle cars.";
  else if (q.includes("audi")) reply = "Audi is a German luxury car manufacturer known for its technology and design.";
  else if (q.includes("prado")) reply = "The Toyota Highlander Prado 2024 is a spacious and capable SUV for all terrains.";
  else if (q.includes("rav4")) reply = "The Toyota RAV4 GR Sport 2024 is a sporty version of the popular RAV4 SUV.";
  else if (q.includes("prius")) reply = "The Toyota Prius (2024) is a fuel-efficient hybrid sedan.";
  else if (q.includes("i8")) reply = "The BMW i8 is a futuristic hybrid sports car from BMW.";
  else if (q.includes("save")) reply = "You can save a car by clicking the heart icon on the car card.";
  else if (q.includes("help")) reply = "How can I assist you?";
  else if (q.includes("thanks")) reply = "You're welcome!";
  else if (q.includes("bye")) reply = "Goodbye! Have a nice day!";
  else if (q.includes("car")) reply = "We have many cars available.";

  const botDiv = document.createElement("div");
  botDiv.className = "bot-msg";
  botDiv.textContent = reply;
  body.appendChild(botDiv);

  input.value = "";
  body.scrollTop = body.scrollHeight;
}

applySavedTheme();
updateCartCount();
filterCars("all");
