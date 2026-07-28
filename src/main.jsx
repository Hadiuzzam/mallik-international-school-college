import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Clock3,
  Download,
  FileText,
  GraduationCap,
  Languages,
  Library,
  Mail,
  MapPin,
  Menu,
  Microscope,
  Phone,
  Share2,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import "./styles.css";
import heroMadrasahGroup from "./hero-madrasah-group.png";
import galleryBoysStrip from "./gallery-boys-strip.png";
import leadersBangladeshiHuzur from "./leaders-bangladeshi-huzur.png";

function formatNumber(value, lang, suffix = "") {
  const text = Math.round(value).toLocaleString(lang === "bn" ? "bn-BD" : "en-US");
  return `${text}${suffix}`;
}

function CountUp({ value, suffix = "", lang }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let frameId;
    const duration = 1800;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(value * eased);

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [value]);

  return <>{formatNumber(displayValue, lang, suffix)}</>;
}

const site = {
  bn: {
    htmlLang: "bn",
    title: "মল্লিক ইন্টারন্যাশনাল স্কুল অ্যান্ড কলেজ",
    meta: "ধানবান্ধি, সিরাজগঞ্জে অবস্থিত মল্লিক ইন্টারন্যাশনাল স্কুল অ্যান্ড কলেজের ডেমো ওয়েবসাইট।",
    topNotice: "২০২৬ শিক্ষাবর্ষে প্লে থেকে একাদশ শ্রেণি পর্যন্ত ভর্তি কার্যক্রম চলছে",
    apply: "ভর্তি আবেদন",
    portal: "লগইন",
    language: "English",
    nav: ["হোম", "পরিচিতি", "একাডেমিক", "ভর্তি", "নোটিশ", "যোগাযোগ"],
    heroKicker: "ধানবান্ধি, সিরাজগঞ্জ",
    heroTitle: "মল্লিক ইন্টারন্যাশনাল স্কুল অ্যান্ড কলেজ",
    heroLead:
      "নৈতিকতা, আধুনিক শিক্ষা ও প্রযুক্তিনির্ভর শেখার পরিবেশ নিয়ে সিরাজগঞ্জের শিক্ষার্থীদের জন্য একটি সমন্বিত স্কুল ও কলেজ ক্যাম্পাস।",
    heroPrimary: "ভর্তি তথ্য দেখুন",
    heroSecondary: "নোটিশ বোর্ড",
    trustLine: "হিফজ বিভাগ • নূরানী বিভাগ • স্কুল শাখা • কলেজ শাখা",
    stats: [
      { value: 1850, suffix: "+", label: "শিক্ষার্থী" },
      { value: 82, suffix: "", label: "শিক্ষক ও স্টাফ" },
      { value: 4, suffix: "", label: "শিক্ষা বিভাগ" },
      { value: 97, suffix: "%", label: "পরীক্ষার সাফল্য" },
    ],
    tickerLabel: "চলমান নোটিশ",
    tickerNews: [
      "হিফজ ও নূরানী বিভাগে ভর্তি চলছে",
      "একাদশ শ্রেণির ওরিয়েন্টেশন প্রোগ্রাম ২২ জুলাই ২০২৬",
      "আবাসিক শিক্ষার্থীদের জন্য নতুন রুটিন প্রকাশ",
      "অভিভাবক সমাবেশ শুক্রবার সকাল ১০টায়",
    ],
    quickLinks: [
      ["ভর্তি আবেদন", "অনলাইন আবেদন, ফরম ও নির্দেশিকা"],
      ["ক্লাস রুটিন", "স্কুল ও কলেজ শাখার সময়সূচি"],
      ["ফলাফল", "টার্ম, মডেল টেস্ট ও বোর্ড ফলাফল"],
      ["অফিস যোগাযোগ", "ফি, সনদ ও প্রশাসনিক সহায়তা"],
    ],
    sectionLabels: {
      about: "পরিচিতি",
      academic: "একাডেমিক",
      admission: "ভর্তি",
      notice: "নোটিশ",
      gallery: "গ্যালারি",
      contact: "যোগাযোগ",
      facilities: "সুবিধাসমূহ",
    },
    aboutTitle: "সিরাজগঞ্জের জন্য একটি আধুনিক শিক্ষা প্রতিষ্ঠান",
    aboutText:
      "মল্লিক ইন্টারন্যাশনাল স্কুল অ্যান্ড কলেজে শিক্ষার্থীদের বিষয়ভিত্তিক দক্ষতা, শৃঙ্খলা, নেতৃত্ব ও মানবিক মূল্যবোধ গড়ে তোলাকে গুরুত্ব দেওয়া হয়। এই ডেমো ওয়েবসাইটটি প্রতিষ্ঠানের পরিচিতি, ভর্তি, নোটিশ, রুটিন, ফলাফল, গ্যালারি ও যোগাযোগকে সহজভাবে উপস্থাপন করে।",
    principal: "অধ্যক্ষের বাণী",
    principalText:
      "আমরা চাই প্রতিটি শিক্ষার্থী আত্মবিশ্বাসী, সৃজনশীল এবং দায়িত্বশীল নাগরিক হিসেবে বেড়ে উঠুক।",
    chairman: "সভাপতির বার্তা",
    chairmanText:
      "অভিভাবক, শিক্ষক ও শিক্ষার্থীদের মধ্যে স্বচ্ছ যোগাযোগই একটি শক্তিশালী প্রতিষ্ঠানের ভিত্তি।",
    academicTitle: "স্কুল ও কলেজ শাখা",
    programs: [
      ["হিফজ ও নূরানী বিভাগ", "কুরআন তিলাওয়াত, হিফজ, তাজবীদ, মাসনুন দোয়া ও আদব-আখলাকের জন্য নিয়মিত তত্ত্বাবধান।"],
      ["স্কুল শাখা", "প্লে থেকে দশম শ্রেণি পর্যন্ত জাতীয় কারিকুলাম, নিয়মিত মূল্যায়ন ও সহশিক্ষা কার্যক্রম।"],
      ["কলেজ শাখা", "একাদশ-দ্বাদশ শ্রেণির বিজ্ঞান, ব্যবসায় শিক্ষা ও মানবিক বিভাগের জন্য ক্লাস, পরীক্ষা ও একাডেমিক কাউন্সেলিং।"],
    ],
    facilitiesTitle: "শিক্ষার্থীদের জন্য গুরুত্বপূর্ণ সুবিধা",
    facilities: [
      ["ডিজিটাল ক্লাসরুম", "প্রজেক্টর, মাল্টিমিডিয়া কনটেন্ট ও smart lesson plan."],
      ["বিজ্ঞান ল্যাব", "Physics, Chemistry ও Biology practical-এর জন্য প্রস্তুত ল্যাব।"],
      ["লাইব্রেরি", "পাঠ্যবই, reference book ও প্রতিযোগিতামূলক পরীক্ষার সহায়ক বই।"],
      ["নিরাপদ ক্যাম্পাস", "শৃঙ্খলাবদ্ধ পরিবেশ, attendance monitoring ও guardian communication."],
    ],
    admissionTitle: "ভর্তি, ফি ও প্রয়োজনীয় ফরম",
    admissionText:
      "এই অংশে ভর্তি বিজ্ঞপ্তি, আবেদন ফরম, মেধাতালিকা, অপেক্ষমান তালিকা এবং পেমেন্ট নির্দেশিকা রাখা যাবে। আপাতত demo content ব্যবহার করা হয়েছে; পরে আপনার আসল তথ্য বসানো যাবে।",
    downloadsTitle: "ডাউনলোড",
    downloads: ["ভর্তি নির্দেশিকা", "আবেদন ফরম", "ক্লাস রুটিন", "Academic calendar"],
    stepsTitle: "ভর্তি প্রক্রিয়া",
    steps: ["ফরম সংগ্রহ/অনলাইন আবেদন", "প্রয়োজনীয় কাগজপত্র জমা", "ভর্তি পরীক্ষা/সাক্ষাৎকার", "ফি পরিশোধ ও ভর্তি নিশ্চিতকরণ"],
    noticesTitle: "সর্বশেষ নোটিশ",
    noticesText:
      "প্রতিষ্ঠানের সবচেয়ে গুরুত্বপূর্ণ তথ্য দ্রুত দেখানোর জন্য নোটিশ বোর্ডটি পরিষ্কার, তারিখভিত্তিক এবং মোবাইল-ফ্রেন্ডলি রাখা হয়েছে।",
    notices: [
      ["২০২৬ শিক্ষাবর্ষে ভর্তি আবেদন শুরু", "ভর্তি", "২৮ জুলাই ২০২৬"],
      ["ষষ্ঠ থেকে দশম শ্রেণির অর্ধবার্ষিক পরীক্ষার রুটিন", "পরীক্ষা", "২৫ জুলাই ২০২৬"],
      ["একাদশ শ্রেণির ওরিয়েন্টেশন প্রোগ্রাম", "কলেজ", "২২ জুলাই ২০২৬"],
      ["অভিভাবক সমাবেশের সময়সূচি প্রকাশ", "প্রশাসন", "১৮ জুলাই ২০২৬"],
    ],
    galleryTitle: "ক্যাম্পাসের মুহূর্ত",
    contactTitle: "আমাদের সাথে যোগাযোগ",
    address: "ধানবান্ধি, সিরাজগঞ্জ",
    email: "info@mallikschoolcollege.edu.bd",
    phone: "+880 1711-000000",
    footerText: "মল্লিক ইন্টারন্যাশনাল স্কুল অ্যান্ড কলেজের premium demo website.",
  },
  en: {
    htmlLang: "en",
    title: "Mallik International School & College",
    meta: "A premium demo website for Mallik International School & College, Dhanbandhi, Sirajganj.",
    topNotice: "Admission is open from Play to Class XI for the 2026 academic session",
    apply: "Apply Now",
    portal: "Login",
    language: "বাংলা",
    nav: ["Home", "About", "Academic", "Admission", "Notice", "Contact"],
    heroKicker: "Dhanbandhi, Sirajganj",
    heroTitle: "Mallik International School & College",
    heroLead:
      "An integrated school and college campus for learners in Sirajganj, built around values, modern academics, and technology-enabled learning.",
    heroPrimary: "View Admission",
    heroSecondary: "Notice Board",
    trustLine: "School Section • College Section • Science Lab • Digital Classrooms",
    stats: [
      { value: 1850, suffix: "+", label: "Students" },
      { value: 82, suffix: "", label: "Teachers & Staff" },
      { value: 4, suffix: "", label: "Academic Divisions" },
      { value: 97, suffix: "%", label: "Exam Success" },
    ],
    tickerLabel: "Live Notice",
    tickerNews: [
      "Admission is open for Hifz and Noorani sections",
      "Class XI orientation program on 22 Jul 2026",
      "New routine published for residential students",
      "Guardian meeting on Friday at 10 AM",
    ],
    quickLinks: [
      ["Admission Apply", "Online application, forms, and guideline"],
      ["Class Routine", "Schedules for school and college sections"],
      ["Results", "Term, model test, and board results"],
      ["Office Support", "Fees, certificates, and admin help"],
    ],
    sectionLabels: {
      about: "About",
      academic: "Academic",
      admission: "Admission",
      notice: "Notice",
      gallery: "Gallery",
      contact: "Contact",
      facilities: "Facilities",
    },
    aboutTitle: "A modern institution for Sirajganj",
    aboutText:
      "Mallik International School & College focuses on subject mastery, discipline, leadership, and human values. This demo website presents the institution profile, admission, notices, routines, results, gallery, and contact in a clear premium experience.",
    principal: "Principal's Message",
    principalText:
      "We want every learner to grow into a confident, creative, and responsible citizen.",
    chairman: "Chairman's Message",
    chairmanText:
      "Transparent communication among guardians, teachers, and students is the foundation of a strong institution.",
    academicTitle: "School and college sections",
    programs: [
      ["Hifz & Noorani Section", "Quran recitation, memorization, tajweed, daily dua, and character-building under regular supervision."],
      ["School Section", "National curriculum support from Play to Class X with regular assessment and co-curricular learning."],
      ["College Section", "Classes, exams, and academic counselling for Science, Business Studies, and Humanities in Class XI-XII."],
    ],
    facilitiesTitle: "Important student facilities",
    facilities: [
      ["Digital Classrooms", "Projectors, multimedia content, and smart lesson plans."],
      ["Science Lab", "Prepared lab support for Physics, Chemistry, and Biology practicals."],
      ["Library", "Textbooks, reference books, and competitive exam support materials."],
      ["Safe Campus", "Disciplined environment, attendance monitoring, and guardian communication."],
    ],
    admissionTitle: "Admission, fees, and required forms",
    admissionText:
      "This section can hold admission circulars, application forms, merit lists, waiting lists, and payment guidelines. Demo content is used for now; your real information can be added step by step.",
    downloadsTitle: "Downloads",
    downloads: ["Admission guideline", "Application form", "Class routine", "Academic calendar"],
    stepsTitle: "Admission process",
    steps: ["Collect form or apply online", "Submit required documents", "Admission test or interview", "Pay fees and confirm admission"],
    noticesTitle: "Latest notices",
    noticesText:
      "The notice board is designed to show the most important institution updates quickly, with a clean date-based and mobile-friendly layout.",
    notices: [
      ["Admission application for 2026 has started", "Admission", "28 Jul 2026"],
      ["Half-yearly exam routine for Class VI-X", "Exam", "25 Jul 2026"],
      ["Class XI orientation program schedule", "College", "22 Jul 2026"],
      ["Guardian meeting schedule published", "Admin", "18 Jul 2026"],
    ],
    galleryTitle: "Campus moments",
    contactTitle: "Get in touch",
    address: "Dhanbandhi, Sirajganj",
    email: "info@mallikschoolcollege.edu.bd",
    phone: "+880 1711-000000",
    footerText: "Premium demo website for Mallik International School & College.",
  },
};

const heroImage = heroMadrasahGroup;
const galleryImages = [
  { src: galleryBoysStrip, position: "left" },
  { src: galleryBoysStrip, position: "center" },
  { src: galleryBoysStrip, position: "right" },
];
const leaderImages = [leadersBangladeshiHuzur, leadersBangladeshiHuzur];

function App() {
  const [lang, setLang] = useState("bn");
  const [menuOpen, setMenuOpen] = useState(false);
  const t = site[lang];
  const isBn = lang === "bn";

  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
    document.title = `${t.title} | Demo`;
    const meta = document.querySelector("meta[name='description']");
    if (meta) meta.setAttribute("content", t.meta);
  }, [t]);

  const navItems = useMemo(
    () => ["#home", "#about", "#academic", "#admission", "#notice", "#contact"],
    []
  );

  const quickIcons = [ClipboardList, CalendarDays, CheckCircle2, Phone];
  const facilityIcons = [Building2, Microscope, Library, ShieldCheck];
  const programIcons = [BookOpen, GraduationCap, Award];

  return (
    <main className={isBn ? "app bangla" : "app"} id="home">
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#home" aria-label={`${t.title} home`}>
            <span className="brand-mark">
              <GraduationCap size={27} />
            </span>
            <span>
              <strong>{t.title}</strong>
              <small>{t.address} • Est. 2010</small>
            </span>
          </a>

          <nav className={menuOpen ? "nav open" : "nav"} aria-label="Main navigation">
            {t.nav.map((item, index) => (
              <a key={item} href={navItems[index]} onClick={() => setMenuOpen(false)}>
                {item}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <button className="lang-btn" type="button" onClick={() => setLang(isBn ? "en" : "bn")}>
              <Languages size={17} />
              {t.language}
            </button>
            <a className="portal-btn" href="#contact">
              <ShieldCheck size={17} />
              {t.portal}
            </a>
            <button
              className="menu-btn"
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((value) => !value)}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      <section className="hero">
        <img className="hero-bg" src={heroImage} alt="Madrasah students reading Quran in class" />
        <div className="hero-overlay" />
        <div className="container hero-content">
          <div className="hero-copy">
            <span className="eyebrow">
              <MapPin size={16} />
              {t.heroKicker}
            </span>
            <h1>{t.heroTitle}</h1>
            <p>{t.heroLead}</p>
            <div className="trust-line">
              <Sparkles size={17} />
              {t.trustLine}
            </div>
            <div className="hero-actions">
              <a className="primary-btn" href="#admission">
                {t.heroPrimary}
                <ArrowRight size={18} />
              </a>
              <a className="secondary-btn" href="#notice">
                {t.heroSecondary}
              </a>
            </div>
          </div>

          <div className="hero-panel" aria-label="Institution highlights">
            {t.stats.map((stat) => (
              <div className="stat" key={stat.label}>
                <strong>
                  <CountUp value={stat.value} suffix={stat.suffix} lang={lang} />
                </strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="headline-ticker" aria-label={t.tickerLabel}>
        <div className="ticker-label">{t.tickerLabel}</div>
        <div className="ticker-window">
          <div className="ticker-track">
            {[...t.tickerNews, ...t.tickerNews].map((item, index) => (
              <span key={`${item}-${index}`}>{item}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="quick-links" aria-label="Quick links">
        <div className="container quick-grid">
          {t.quickLinks.map(([title, text], index) => {
            const Icon = quickIcons[index];
            return (
              <a href={index === 0 ? "#admission" : index === 3 ? "#contact" : "#academic"} className="quick-card" key={title}>
                <Icon size={22} />
                <span>
                  <strong>{title}</strong>
                  <small>{text}</small>
                </span>
              </a>
            );
          })}
        </div>
      </section>

      <section className="section split" id="about">
        <div className="container split-grid">
          <div>
            <span className="section-kicker">{t.sectionLabels.about}</span>
            <h2>{t.aboutTitle}</h2>
            <p>{t.aboutText}</p>
          </div>
          <div className="message-grid">
            <article className="message-card">
              <div
                className="leader-photo principal-photo"
                role="img"
                aria-label={isBn ? "অধ্যক্ষের ডেমো ছবি" : "Demo portrait of principal"}
                style={{ backgroundImage: `url(${leaderImages[0]})` }}
              />
              <Users size={24} />
              <h3>{t.principal}</h3>
              <p>{t.principalText}</p>
            </article>
            <article className="message-card dark">
              <div
                className="leader-photo chairman-photo"
                role="img"
                aria-label={isBn ? "সভাপতির ডেমো ছবি" : "Demo portrait of chairman"}
                style={{ backgroundImage: `url(${leaderImages[1]})` }}
              />
              <ShieldCheck size={24} />
              <h3>{t.chairman}</h3>
              <p>{t.chairmanText}</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section muted" id="academic">
        <div className="container">
          <div className="section-heading">
            <span className="section-kicker">{t.sectionLabels.academic}</span>
            <h2>{t.academicTitle}</h2>
          </div>
          <div className="pillar-grid">
            {t.programs.map(([title, text], index) => {
              const Icon = programIcons[index];
              return (
                <article className="pillar-card" key={title}>
                  <div className="card-icon">
                    <Icon size={24} />
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section facilities">
        <div className="container">
          <div className="section-heading">
            <span className="section-kicker">{t.sectionLabels.facilities}</span>
            <h2>{t.facilitiesTitle}</h2>
          </div>
          <div className="facility-grid">
            {t.facilities.map(([title, text], index) => {
              const Icon = facilityIcons[index];
              return (
                <article className="facility-card" key={title}>
                  <Icon size={24} />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section admission" id="admission">
        <div className="container admission-grid">
          <div>
            <span className="section-kicker">{t.sectionLabels.admission}</span>
            <h2>{t.admissionTitle}</h2>
            <p>{t.admissionText}</p>
          </div>
          <div className="admission-side">
            <div className="download-box">
              <h3>{t.downloadsTitle}</h3>
              {t.downloads.map((item) => (
                <a href="#contact" key={item}>
                  <Download size={18} />
                  {item}
                </a>
              ))}
            </div>
            <div className="steps-box">
              <h3>{t.stepsTitle}</h3>
              {t.steps.map((item, index) => (
                <div className="step" key={item}>
                  <span>{index + 1}</span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section notices" id="notice">
        <div className="container notice-grid">
          <div className="notice-copy">
            <span className="section-kicker">{t.sectionLabels.notice}</span>
            <h2>{t.noticesTitle}</h2>
            <p>{t.noticesText}</p>
          </div>
          <div className="notice-list">
            {t.notices.map(([title, category, date]) => (
              <article className="notice-item" key={title}>
                <time>{date}</time>
                <div>
                  <span>{category}</span>
                  <h3>{title}</h3>
                </div>
                <ArrowRight size={18} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section gallery">
        <div className="container">
          <div className="section-heading">
            <span className="section-kicker">{t.sectionLabels.gallery}</span>
            <h2>{t.galleryTitle}</h2>
          </div>
          <div className="gallery-grid">
            {galleryImages.map((image, index) => (
              <div
                className={`gallery-position-${image.position}`}
                role="img"
                aria-label={`Campus moment ${index + 1}`}
                style={{ backgroundImage: `url(${image.src})` }}
                key={`${image.position}-${index}`}
              />
            ))}
          </div>
        </div>
      </section>

      <footer className="footer" id="contact">
        <div className="container footer-grid">
          <div>
            <a className="brand footer-brand" href="#home">
              <span className="brand-mark">
                <GraduationCap size={27} />
              </span>
              <span>
                <strong>{t.title}</strong>
                <small>{t.footerText}</small>
              </span>
            </a>
          </div>
          <address>
            <h2>{t.contactTitle}</h2>
            <p>
              <MapPin size={17} /> {t.address}
            </p>
            <p>
              <Mail size={17} /> {t.email}
            </p>
            <p>
              <Phone size={17} /> {t.phone}
            </p>
          </address>
          <div className="footer-mini">
            <p>
              <Clock3 size={17} />
              {isBn ? "অফিস সময়: সকাল ৮টা - বিকাল ৪টা" : "Office hour: 8 AM - 4 PM"}
            </p>
            <p>
              <FileText size={17} />
              {isBn ? "ডেমো তথ্য, আসল তথ্য পরে বসানো যাবে" : "Demo information, real data can be added later"}
            </p>
            <div className="socials" aria-label="Social links">
              <a href="#home" aria-label="Share">
                <Share2 size={18} />
              </a>
              <a href={`mailto:${t.email}`} aria-label="Email">
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
