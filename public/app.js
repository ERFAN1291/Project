const IMAGE_BASE = "https://ansoocafe.com/u_products/original/";
const categories = [
  {
    id: "breakfast", name: "صبحانه", english: "BREAKFAST", products: [
      ["املت حامد",330000,"1399/03/10-219-5.webp"],
      ["کیان",570000,"1399/03/3-222-1.webp"],
      ["املت قارچ",450000,"1399/03/4-223-2.webp"],
      ["نیمرو",210000,"1399/03/12-226-5.webp"],
      ["سوسیس و تخم‌مرغ",330000,"1399/03/11-214-3.webp"],
      ["سودابه",370000,"1399/03/2-27-Sodabe.webp"]
    ]
  },
  {
    id: "coffee", name: "قهوه", english: "COFFEE", products: [
      ["فرنچ پرس",380000,"1399/03/14-39-642.jpg"],
      ["اسپرسو دوبل",300000,"1399/03/13-232-2.webp"],
      ["ترک",295000,"1399/03/16-41-593.jpg"],
      ["آمریکانو",310000,"1399/03/15-234-3.webp"],
      ["کاپوچینو",340000,"1399/03/19-236-5.webp"],
      ["کافه لاته",355000,"1399/03/17-242-11.webp"],
      ["موکاچینو",370000,"1399/03/20-243-12.webp"],
      ["لاته ماکیاتو",320000,"1399/03/18-244-14.webp"],
      ["کارامل ماکیاتو",370000,"1399/03/22-245-13.webp"],
      ["کورتادو",340000,"1399/04/63-246-E712B2EE-50C3-4D4F-8C0C-B305BB201C0A.webp"]
    ]
  },
  {
    id: "herbal-tea", name: "دمنوش", english: "HERBAL TEA", products: [
      ["استرابری کیس",380000,"1403/07/739-185-IMG_6747.JPG"],
      ["لمون گرس",380000,"1403/07/740-186-IMG_6749.JPG"],
      ["رویال جاسمین",380000,"1403/07/741-187-IMG_6746.JPG"],
      ["گلدن وانیلا",380000,"1403/07/742-188-goldenVanila.webp"],
      ["بهار نارنج",335000,"1399/03/27-174-ansoo3.jpg"],
      ["به لیمو",335000,"1399/03/28-175-ansoo2.jpg"],
      ["چای ترش",335000,"1401/04/281-177-ansoo8.jpg"],
      ["گل گاوزبان",335000,"1399/03/29-176-ansoo6.jpg"],
      ["چای سبز",335000,"1399/08/70-178-ansoo2.jpg"]
    ]
  },
  {
    id: "hot-drinks", name: "نوشیدنی‌های گرم", english: "HOT DRINKS", products: [
      ["هات چاکلت کلاسیک",420000,"1403/07/736-171-hotChakletClassic.webp"],
      ["پینک چاکلت",420000,"1403/07/738-166-ansoo10.jpg"],
      ["هات چاکلت فندقی",440000,"1403/07/737-170-HotChakletFandoghi.webp"],
      ["شیر و کره بادام زمینی",350000,"1403/08/743-172-ansoo19.jpg"],
      ["چای ماسالا",360000,"1399/03/26-51-600.jpg"],
      ["شیر عسل با دارچین",320000,"1403/08/744-173-ansoo15.jpg"],
      ["چای کلداستاپ",320000,"1399/03/45-68-628.jpg"],
      ["چای دمی لاهیجان",200000,"1399/03/25-169-Tea.webp"],
      ["چای دمی دو نفره در قوری",440000,"1399/03/23-48-Teafor2.jpeg"]
    ]
  },
  {
    id: "cakes", name: "کیک خانگی", english: "HOMEMADE CAKES", products: [
      ["کیک هویج",365000,"1399/03/30-55-604.jpg"],
      ["کیک شکلاتی ایرلندی",365000,"1399/03/47-70-629.jpg"],
      ["چیز کیک شکلاتی",365000,"1399/03/46-69-ChizCakeShokolati.webp"],
      ["تارت خرما و شیرعسل",365000,"1399/04/69-88-Tart.jpeg"]
    ]
  },
  {
    id: "cold-drinks", name: "نوشیدنی‌های سرد", english: "COLD DRINKS", products: [
      ["موهیتو",470000,"1399/08/71-249-IMG_9745.webp"],
      ["اسموتی ترش",500000,"1401/03/275-203-SmotiTorsh.webp"],
      ["اسموتی شاتوت و توت‌فرنگی",500000,"1402/05/293-205-totfarangi.webp"],
      ["اسموتی هندوانه یا طالبی",350000,"1399/03/34-59-608.jpg"],
      ["شربت سوفیا",350000,"1399/03/49-204-Sofia.webp"],
      ["شربت نوشین",380000,"1399/03/50-235-4.webp"],
      ["سردنوش‌های ایرانی",350000,"1399/03/32-208-SardNosh.webp"],
      ["لیموناد",360000,"1399/03/35-207-Lemonad.webp"],
      ["لیموناد توت‌فرنگی",400000,"1399/03/36-206-lemonadTotfarangi.webp"]
    ]
  },
  {
    id: "iced-coffee", name: "قهوه‌های سرد و فراپه", english: "ICED COFFEE & FRAPPE", products: [
      ["آمریکانو سرد",310000,"1400/06/74-101-IceAmricano.jpeg"],
      ["لاته سرد",360000,"1400/06/75-102-IceLatte.jpeg"],
      ["موکا سرد",380000,"1400/06/76-103-IceMoca2.jpeg"],
      ["فراپاچینو",530000,"1400/06/77-104-Frapaccino.jpeg"],
      ["کارامل/موکا فراپاچینو",560000,"1400/06/78-105-CaramelFrapaccino.jpeg"],
      ["آفوگاتو",390000,"1400/06/80-100-Afogato.jpeg"]
    ]
  },
  {
    id: "desserts", name: "دسر", english: "DESSERTS", products: [
      ["شیک",450000,"1399/03/38-209-ShikTptfarangi.webp"],
      ["شیک قهوه",500000,"1399/03/55-247-IMG_9743.webp"],
      ["کافه گلاسه",500000,"1399/03/52-248-IMG_9742.webp"],
      ["گلاسه‌ها",430000,"1399/03/37-210-CafeGelase.webp"],
      ["شیک بادام زمینی",550000,"1399/03/54-229-7.webp"],
      ["شیک نوتلا",550000,"1401/03/267-228-6.webp"],
      ["بستنی جورواجور",450000,"1399/03/53-230-8.webp"]
    ]
  },
  {
    id: "salad", name: "سالاد", english: "SALAD", products: [
      ["سالاد سزار",880000,"1399/03/40-237-6.webp"]
    ]
  },
  {
    id: "soup", name: "سوپ", english: "SOUP", products: [
      ["سوپ قارچ",420000,"1399/03/58-202-17.webp"],
      ["سوپ بروکلی",420000,"1403/08/755-231-1.webp"],
      ["کدو حلوایی",420000,"1403/08/756-196-SoupKado.webp"]
    ]
  },
  {
    id: "food", name: "غذا و میان‌وعده", english: "FOOD & SNACKS", products: [
      ["کوکوسبزی",550000,"1400/09/88-201-16.webp"],
      ["بورک آنسو",850000,"1399/03/43-182-2.webp"],
      ["لازانیا",850000,"1399/03/41-221-6.webp"],
      ["پاستا آلفردو",750000,"1399/03/42-213-PastaAlferedo.webp"],
      ["پاستا پستو",800000,"1403/08/745-225-4.webp"],
      ["پاستا روزتا",550000,"1403/08/752-224-3.webp"],
      ["پاستا اسفناج",650000,"1399/08/73-211-PastaEsfenaj.webp"],
      ["چاپاتا بیکن",800000,"1403/08/750-190-ChapataBeyken.webp"],
      ["چاپاتا مرغ چیلی",850000,"1403/08/746-180-ansoo16.jpg"],
      ["چاپاتا مرغ و پستو",880000,"1403/08/751-191-ChapataMorghPesto.webp"],
      ["سیب‌زمینی و سوسیس با سس آلفردو",650000,"1401/04/280-99-1.webp"],
      ["املت حامد",450000,"1399/03/60-220-5.webp"],
      ["سوسیس و تخم‌مرغ",450000,"1399/03/61-215-3.webp"],
      ["املت بیکن",600000,"1399/03/57-218-4.webp"]
    ]
  }
];

const money = new Intl.NumberFormat("fa-IR");
const nav = document.getElementById("categoryNav");
const content = document.getElementById("menuContent");

function renderMenu() {
  nav.innerHTML = categories.map(category => `
    <a class="category-link" href="#${category.id}">${category.name}</a>
  `).join("");

  content.innerHTML = categories.map(category => `
    <section class="menu-section" id="${category.id}">
      <div class="section-heading">
        <h3>${category.name}</h3>
        <span></span>
        <small>${category.english}</small>
      </div>
      <div class="product-grid">
        ${category.products.map(([name, price, image]) => `
          <article class="product-card">
            <div class="product-image-wrap">
              <img class="product-image" src="${IMAGE_BASE + image}" alt="${name}" loading="lazy" decoding="async">
            </div>
            <div class="product-info">
              <h4 class="product-name">${name}</h4>
              <div class="product-price">${money.format(price)} <small>تومان</small></div>
            </div>
          </article>
        `).join("")}
      </div>
    </section>
  `).join("");

  content.querySelectorAll(".product-image").forEach(image => {
    image.addEventListener("error", () => {
      image.src = "/placeholder.svg";
      image.classList.add("is-fallback");
    }, { once: true });
  });
}

function setupWelcome() {
  const screen = document.getElementById("welcomeScreen");
  const page = document.getElementById("menuPage");
  const enter = document.getElementById("enterMenu");
  enter.addEventListener("click", () => {
    screen.classList.add("is-hidden");
    page.setAttribute("aria-hidden", "false");
    document.body.classList.add("menu-open");
    window.setTimeout(() => screen.remove(), 700);
  });
}

function setupActiveCategory() {
  const links = [...document.querySelectorAll(".category-link")];
  const sections = categories.map(category => document.getElementById(category.id));
  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    links.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${visible.target.id}`));
  }, { rootMargin: "-22% 0px -65% 0px", threshold: [0, .1, .25, .5] });
  sections.forEach(section => observer.observe(section));
}

renderMenu();
setupWelcome();
setupActiveCategory();
