const translations = {
  zh: {
    brand: "張語恩",
    navAbout: "關於",
    navWork: "事蹟",
    navContact: "聯絡",
    theme: "深色",
    eyebrow: "介面設計 / 互動作品 / 偶爾研究城市裡的聲音",
    heroTitle: "嗨，我是張語恩，喜歡把怪點子做成真的。",
    heroText: "平常做設計、寫一點前端，也愛把資料、聲音和動畫混在一起，做出看起來有點酷、用起來很順的東西。",
    ctaContact: "找我聊聊",
    ctaExplore: "看看我做過什麼",
    chipOne: "互動裝置",
    chipTwo: "實驗專案",
    tickerA: "生成式介面",
    tickerB: "資料敘事",
    tickerC: "城市檔案",
    aboutEyebrow: "關於我",
    aboutTitle: "一位虛構人物，但生活看起來真的滿忙。",
    aboutBody: "張語恩喜歡觀察大家怎麼在城市裡生活，也很常把一些日常小東西拿來做成作品。白天她在做介面設計，晚上可能在整理捷運聲、天氣資料，或把老照片改成互動網站。她覺得好的科技不用一直喊自己很厲害，只要讓人自然地想繼續玩下去就夠了。",
    statYears: "年經驗",
    statTalks: "場分享",
    statCups: "杯冷萃",
    workEyebrow: "事蹟與亮點",
    workTitle: "一些她做過、講過，或正在亂想的事。",
    cardOneTitle: "夜行資料劇場",
    cardOneBody: "把 12 萬筆城市開放資料做成即時畫面，觀眾可以用手機光源改變投影的節奏。",
    cardTwoTitle: "透明感設計系統",
    cardTwoBody: "幫虛構新創 Nebula Desk 做了一套可以切換深淺色的介面規範。",
    cardThreeTitle: "聲音地圖",
    cardThreeBody: "收集市場、車站和海邊的聲音，再把它們變成可以點來點去的時間軸。",
    cardFourTitle: "週三微型工作坊",
    cardFourBody: "和設計師、工程師、學生一起用原生 JavaScript，在三小時內做出可以展示的小原型。",
    timelineEyebrow: "更多資料",
    timelineTitle: "時間線大概長這樣，越後面越忙。",
    timeOne: "被選進「亞洲未來介面 30 人」，順便分享了一些資料視覺和情緒設計的想法。",
    timeTwo: "做完《雨聲索引》互動網站，把 365 天的雨量變成可以聽的資料作品。",
    timeThree: "去創意科技節分享怎麼不用框架，也能做出有節奏感的前端動畫。",
    timeFour: "正在準備個人展《Lightweight Future》，內容會聊 AI、日常工具和一些很私人的記憶。",
    contactEyebrow: "聯絡我",
    contactTitle: "想聊設計、作品、合作，或只是想約杯咖啡，都可以。"
  },
  en: {
    brand: "Yuen Chang",
    navAbout: "About",
    navWork: "Milestones",
    navContact: "Contact",
    theme: "Dark",
    eyebrow: "Interface design / Interactive projects / Sometimes city sounds",
    heroTitle: "Hi, I’m Yuen Chang. I like turning odd ideas into real things.",
    heroText: "Most days I design interfaces, write a bit of frontend code, and mix data, sound, and motion into things that feel slick and easy to use.",
    ctaContact: "Let’s chat",
    ctaExplore: "See what I’ve made",
    chipOne: "Installations",
    chipTwo: "Experiments",
    tickerA: "Generative Interface",
    tickerB: "Data Storytelling",
    tickerC: "Urban Archive",
    aboutEyebrow: "About",
    aboutTitle: "A fictional person, but honestly, she seems pretty busy.",
    aboutBody: "Yuen likes noticing how people move through cities, then turning tiny everyday things into projects. By day she designs interfaces; at night she might be sorting metro sounds, weather data, or old photos into an interactive website. She thinks good tech does not need to brag. It just needs to make people want to keep exploring.",
    statYears: "years",
    statTalks: "talks",
    statCups: "cold brews",
    workEyebrow: "Highlights",
    workTitle: "A few things she has made, talked about, or is still overthinking.",
    cardOneTitle: "Nocturne Data Theater",
    cardOneBody: "Turned 120,000 city open-data points into live visuals, with visitors changing the projection rhythm using phone lights.",
    cardTwoTitle: "Liquid Interface System",
    cardTwoBody: "Made a light-and-dark interface system for the fictional startup Nebula Desk.",
    cardThreeTitle: "Sound Map",
    cardThreeBody: "Collected sounds from markets, stations, and the seaside, then turned them into a timeline you can poke around.",
    cardFourTitle: "Wednesday Micro Lab",
    cardFourBody: "Built tiny demo-ready JavaScript prototypes with designers, engineers, and students in three-hour sessions.",
    timelineEyebrow: "More",
    timelineTitle: "The timeline looks something like this, and it only gets busier.",
    timeOne: "Picked for Asia Future Interface 30 and shared some thoughts on data visuals and emotional design.",
    timeTwo: "Finished Rain Index, an interactive site that turns 365 days of rain into something you can hear.",
    timeThree: "Talked at a creative tech festival about making rhythmic frontend motion without a framework.",
    timeFour: "Preparing Lightweight Future, a solo show about AI, daily tools, and very personal memories.",
    contactEyebrow: "Contact",
    contactTitle: "Want to talk design, projects, collaboration, or just coffee? I’m in."
  }
};

const root = document.documentElement;
const langButton = document.querySelector("#langToggle");
const themeButton = document.querySelector("#themeToggle");
const themeLabel = themeButton.querySelector("[data-i18n='theme']");
let currentLang = "zh";

const tickerTrack = document.querySelector(".ticker-track");
tickerTrack.innerHTML += tickerTrack.innerHTML;

function createParticles() {
  const field = document.querySelector(".particle-field");
  const total = window.matchMedia("(max-width: 640px)").matches ? 24 : 46;
  const colors = ["var(--blue)", "var(--coral)", "var(--mint)", "var(--violet)"];

  field.innerHTML = "";
  for (let index = 0; index < total; index += 1) {
    const spark = document.createElement("span");
    spark.className = "spark";
    spark.style.left = `${Math.random() * 100}%`;
    spark.style.top = `${Math.random() * 120}%`;
    spark.style.color = colors[index % colors.length];
    spark.style.background = colors[index % colors.length];
    spark.style.setProperty("--duration", `${9 + Math.random() * 12}s`);
    spark.style.animationDelay = `${Math.random() * -16}s`;
    field.appendChild(spark);
  }
}

function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    if (translations[lang][key]) node.textContent = translations[lang][key];
  });
  langButton.textContent = lang === "zh" ? "EN" : "中";
  themeLabel.textContent = root.dataset.theme === "dark"
    ? translations[lang].theme
    : lang === "zh" ? "淺色" : "Light";

  if (window.gsap) {
    gsap.fromTo("[data-i18n]", { y: 8, opacity: 0.3 }, { y: 0, opacity: 1, duration: 0.35, stagger: 0.006, ease: "power2.out" });
  }
}

function setTheme(theme) {
  root.dataset.theme = theme;
  const isDark = theme === "dark";
  themeButton.querySelector(".theme-icon").textContent = isDark ? "◐" : "☼";
  themeLabel.textContent = isDark
    ? translations[currentLang].theme
    : currentLang === "zh" ? "淺色" : "Light";
}

langButton.addEventListener("click", () => setLanguage(currentLang === "zh" ? "en" : "zh"));
themeButton.addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark"));

document.addEventListener("pointermove", (event) => {
  const glow = document.querySelector(".cursor-glow");
  glow.style.transform = `translate(${event.clientX - 208}px, ${event.clientY - 208}px)`;
});

function animateCounts() {
  document.querySelectorAll("[data-count]").forEach((item) => {
    const target = Number(item.dataset.count);
    const state = { value: 0 };
    gsap.to(state, {
      value: target,
      duration: 1.8,
      ease: "power3.out",
      scrollTrigger: { trigger: item, start: "top 82%", once: true },
      onUpdate: () => {
        item.textContent = Math.round(state.value);
      }
    });
  });
}

function initAnimations() {
  if (!window.gsap) return;
  document.body.classList.add("gsap-ready");
  gsap.registerPlugin(ScrollTrigger);

  gsap.from(".site-header", { y: -26, opacity: 0, duration: 0.8, ease: "power3.out" });
  gsap.from(".reveal", { y: 34, opacity: 0, duration: 0.9, stagger: 0.11, ease: "power3.out" });
  gsap.from(".portrait", { rotateX: 12, rotateY: -18, scale: 0.82, opacity: 0, duration: 1.2, ease: "expo.out" });
  gsap.from(".signal-bars", { y: 26, opacity: 0, scale: 0.84, duration: 0.9, delay: 0.55, ease: "back.out(1.8)" });

  gsap.to(".orbit-one", { rotate: 360, duration: 18, repeat: -1, ease: "none" });
  gsap.to(".orbit-two", { rotate: -360, duration: 24, repeat: -1, ease: "none" });
  gsap.to(".floating-chip", { y: -16, duration: 2.2, repeat: -1, yoyo: true, stagger: 0.28, ease: "sine.inOut" });
  gsap.to(".ticker-track", { xPercent: -50, duration: 18, repeat: -1, ease: "none" });
  gsap.fromTo(".scan-beam", { y: -210, opacity: 0 }, { y: 210, opacity: 0.78, duration: 3.4, repeat: -1, yoyo: true, ease: "sine.inOut" });

  gsap.utils.toArray(".feature-card, .timeline-item, .about-panel, .contact-card, .tag-cloud span").forEach((element) => {
    gsap.from(element, {
      y: 70,
      opacity: 0,
      rotateX: 8,
      duration: 0.9,
      ease: "power3.out",
      scrollTrigger: { trigger: element, start: "top 86%" }
    });
  });

  gsap.utils.toArray(".section-heading").forEach((element) => {
    gsap.from(element, {
      y: 38,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: { trigger: element, start: "top 86%" }
    });
  });

  gsap.to(".hero-stage", {
    yPercent: -8,
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: 1
    }
  });

  animateCounts();
}

createParticles();
window.addEventListener("load", initAnimations);
