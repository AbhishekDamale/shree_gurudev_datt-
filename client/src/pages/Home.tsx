import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Accessibility,
  Bell,
  CalendarDays,
  CalendarPlus,
  Check,
  ChevronDown,
  ChevronRight,
  Clock3,
  Copy,
  ExternalLink,
  Heart,
  HandHeart,
  Highlighter,
  Instagram,
  ImagePlus,
  Landmark,
  Languages,
  LocateFixed,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Pencil,
  Quote,
  ScrollText,
  Share2,
  Sparkles,
  Send,
  ShieldCheck,
  Volume2,
  Utensils,
  Users,
  WalletCards,
  X,
  Youtube,
} from "lucide-react";

type Lang = "mr" | "en";

type BiProps = {
  mr: string;
  en: string;
  lang: Lang;
};

function Bi({ mr, en, lang }: BiProps) {
  return <>{lang === "mr" ? mr : en}</>;
}

const images = {
  portrait: "/assets/portrait.webp",
  construction: "/assets/new-temple.webp",
  shrine: "/assets/shrine.webp",
  shrineClose: "/assets/shrine-close.webp",
  sanctum: "/assets/sanctum.webp",
  prasad: "/assets/prasad.webp",
  qr: "/assets/donation-qr.webp",
};

const heroImage = { src: "/assets/hero-darshan.webp", alt: "फुलांनी सजलेले स्वयंभू श्री गुरुदेव दत्त", labelMr: "फुलांनी सजलेले मंगल दर्शन", labelEn: "A flower-adorned sacred darshan" };
const yatraPoster = "/assets/yatra-poster.webp";
const officialUpiId = "trust1756@iob";
const GOOGLE_APPS_SCRIPT_WEB_APP_URL: string = "https://bnkibfwaqfthzzaaevnt.supabase.co/functions/v1/notice-board";
const officialInstagramUrl = "https://www.instagram.com/shree_gurudevdatta_3?dmpr=MXMzNXh5cGZ3Z2JuMQ==";
const officialYoutubeUrl = "https://www.youtube.com/@swayambhudatta";
const officialWhatsappGroupUrl = "https://chat.whatsapp.com/GsHc1EdvtC7BkrLNaKo6TE?s=cl&p=a&iam=2";
const mapsUrl = "https://www.google.co.in/maps/dir//7WG6%2BQ48+Shri+Kshetra+Swayambhu+Datta+Mandir,+Shingave+Keshav,+Maharashtra+414501/@18.8588848,73.677591,9z/data=!4m18!1m8!3m7!1s0x3bdca1af96ba5897:0xb6ef42e55012fbe3!2sShri+Kshetra+Swayambhu+Datta+Mandir!8m2!3d19.2769176!4d74.9103336!15sCiFzcmVlIGRhdHRhIG1hbmRpciBzaGluZ2F2ZSBrZXNoYXZaIyIhc3JlZSBkYXR0YSBtYW5kaXIgc2hpbmdhdmUga2VzaGF2kgEMaGluZHVfdGVtcGxlmgEjQ2haRFNVaE5NRzluUzBWSlEwRm5TVVJDZWpkeFJsWm5FQUXgAQD6AQQIABAi!16s%2Fg%2F11g616x3l7!4m8!1m0!1m5!1m1!1s0x3bdca1af96ba5897:0xb6ef42e55012fbe3!2m2!1d74.9103336!2d19.2769176!3e3?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D";

const templeContacts = [
  { nameMr: "आशिष थिगळे सर", nameEn: "Ashish Thigale Sir", phone: "8766988080", primary: true },
  { nameMr: "अर्जुन घोरपडे", nameEn: "Arjun Ghorpade", phone: "8208349293", primary: false },
  { nameMr: "ज्ञानदेव घोरपडे", nameEn: "Dnyandev Ghorpade", phone: "9404282909", primary: false },
  { nameMr: "बलभीम ससे", nameEn: "Balbhim Sase", phone: "8698722882", primary: false },
  { nameMr: "राजकुमार घोरपडे", nameEn: "Rajkumar Ghorpade", phone: "8208474780", primary: false },
];

const committeeMembers = [
  { sr: 1, nameMr: "श्री सीताराम श्रीधर गाडेकर", nameEn: "Shri Sitaram Shridhar Gadekar", roleMr: "अध्यक्ष", roleEn: "Adhyaksha", phone: "9763951434", displayPhone: "97639 51434" },
  { sr: 2, nameMr: "श्री सारंगधर काशिनाथ रणसिंग", nameEn: "Shri Sarangdhar Kashinath Ransing", roleMr: "सचिव", roleEn: "Sachiv", phone: "9975788133", displayPhone: "99757 88133" },
  { sr: 3, nameMr: "श्री राजकुमार अंबादास घोरपडे", nameEn: "Shri Rajkumar Ambadas Ghorpade", roleMr: "कार्याध्यक्ष", roleEn: "Karyadhyaksha", phone: "8208474780", displayPhone: "82084 74780" },
  { sr: 4, nameMr: "श्री अर्जुन लहानू घोरपडे", nameEn: "Shri Arjun Lahanu Ghorpade", roleMr: "विश्वस्त", roleEn: "Vishwasta", phone: "8208349293", displayPhone: "82083 49293" },
  { sr: 5, nameMr: "श्री बलभीम मंजाबापू ससे", nameEn: "Shri Balbhim Manjabapu Sase", roleMr: "विश्वस्त", roleEn: "Vishwasta", phone: "8698722882", displayPhone: "86987 22882" },
  { sr: 6, nameMr: "श्री ज्ञानदेव किसन घोरपडे", nameEn: "Shri Dnyandev Kisan Ghorpade", roleMr: "विश्वस्त", roleEn: "Vishwasta", phone: "9404282909", displayPhone: "94042 82909" },
  { sr: 7, nameMr: "श्री अंबादास जगन्नाथ बोंगाणे", nameEn: "Shri Ambadas Jagannath Bongane", roleMr: "विश्वस्त", roleEn: "Vishwasta", phone: "9834808192", displayPhone: "98348 08192" },
  { sr: 8, nameMr: "श्री राजेंद्र लक्ष्मण घोरपडे", nameEn: "Shri Rajendra Laxman Ghorpade", roleMr: "विश्वस्त", roleEn: "Vishwasta", phone: "8390540999", displayPhone: "83905 40999" },
  { sr: 9, nameMr: "श्री ज्ञानदेव दामू घोरपडे", nameEn: "Shri Dnyandev Damu Ghorpade", roleMr: "विश्वस्त", roleEn: "Vishwasta", phone: "9881321796", displayPhone: "98813 21796" },
  { sr: 10, nameMr: "श्री संतोष दशरथ वाघ", nameEn: "Shri Santosh Dashrath Wagh", roleMr: "विश्वस्त", roleEn: "Vishwasta", phone: "9545306045", displayPhone: "95453 06045" },
];

const aartiTexts = [
  {
    titleMr: "श्री दत्तांची आरती",
    titleEn: "Shri Datta Aarti",
    body: `त्रिगुणात्मक त्रैमूर्ती दत्त हा जाणा
त्रिगुणात्मक त्रैमूर्ती दत्त हा जाणा।
त्रिगुणी अवतार त्रैलोक्य राणा ।
नेती नेती शब्द न ये अनुमाना॥
सुरवर मुनिजन योगी समाधी न ये ध्याना ॥ १ ॥

जय देव जय देव जय श्री गुरुद्त्ता ।
आरती ओवाळिता हरली भवचिंता ॥ धृ ॥

सबाह्य अभ्यंतरी तू एक द्त्त ।
अभाग्यासी कैची कळेल हि मात ॥
पराही परतली तेथे कैचा हेत ।
जन्ममरणाचाही पुरलासे अंत ॥ २ ॥

दत्त येऊनिया ऊभा ठाकला ।
भावे साष्टांगेसी प्रणिपात केला ॥
प्रसन्न होऊनि आशीर्वाद दिधला ।
जन्ममरणाचा फेरा चुकवीला ॥ ३ ॥

दत्त दत्त ऐसें लागले ध्यान ।
हरपले मन झाले उन्मन ॥
मी तू पणाची झाली बोळवण ।
एका जनार्दनी श्रीदत्तध्यान ॥ ४ ॥`,
  },
  {
    titleMr: "श्री गुरु दत्तराज मूर्ती ओवाळीतो प्रेमे आरती",
    titleEn: "Aarti to Shri Guru Dattatreya",
    body: `श्री गुरु दत्तराज मूर्ती ओवाळीतो प्रेमे आरती ॥धृ॥

ब्रम्हा विष्णू शंकराचा, असे अवतार श्री गुरुचा|
कराया उद्धार जगाचा, जाहला बाळ अत्रीऋषीचा|
धरीला वेष असे यतीचा, मस्तकी मुगुट शोभे जटेचा|
कंठी रुद्राक्ष माळ धरुनी,हातामधे अयुधे बहुत वरूनी ,|
तेणे भक्तांचे क्लेश हरूनी,त्यासी करूनी नमन|
अघशमन होईल रिपुदमन, गमन असे त्रिलोक्यावरती|
......... ओवाळीतो प्रेमे आरती॥१॥

गाणगापुरी वस्ती ज्याची, प्रीती औदुंबर छायेसी|
भीमा अमर संगमासी भक्ती असे बहूत सुशिष्यांची|
वाट दावूनीया योगाची ठेव देत असे निज मुक्तीची|
काशी क्षेत्री स्नान करितो करविरी भिक्षेला जातो|
माहुरी निद्रेला वरीतो तरतरीत छाती, भरजरित|
नेत्र, गरगरित शोभतो त्रिशुळ जया हाती|
......... ओवाळीतो प्रेमे आरती ॥२॥

अवधुत स्वामी सुखानंदा ओवाळीतो सौख्यकंदा|
तारी हा दास रुदनकंदा सोडवी विषय मोहछंदा|
आलो शरण अत्रीनंदा दावी सद्गुरु ब्रम्हनंदा|
चुकवी चौरयांशीचा फेरा घालीती षडरिपू मज घेरा|
गांजीती पुत्र पौत्र दारा वदवी भजन मुखी, तव|
पूजन करीत असे सुजन तयांचे या दासावरती|
......... ओवाळीतो प्रेमे आरती ॥३॥`,
  },
  {
    titleMr: "आरती ओवाळूं श्रीगुरु दत्तराज स्वामी",
    titleEn: "Aarti to Shri Guru Datt Raj Swami",
    body: `आरती ओवाळूं श्रीगुरु दत्तराज स्वामी ।।
शरण आलो तुला देवा भक्तीने हा मी ॥ धृ. ॥

तारीं तारीं स्वामी आतं बुडतो भवडोहीं ।।
अहंभाव जाळुनि माते कृपेने पाही ॥ १ ॥

शुद्धभाव देऊनि मज लावीं तव भजनीं ।।
प्रपंची त्रासलो यांतुनि काढावे क्षणीं ॥ २ ॥

तवगुणलीळा नित्यनिरंतर ऎकवी श्रवणी ।।
हाची वर मजला द्यावा श्रीगुरुमूर्तीनीं ॥ ३ ॥

मोरेश्वरसुत वासुदेव हा करितो तव सेवा ।।
स्वामि समर्था देई यांसी भक्तीचा ठेवा ॥ ४ ॥`,
  },
  {
    titleMr: "॥ श्री घोरकष्टोद्धरण स्तोत्रम् ॥",
    titleEn: "Shri Ghorakashtoddharana Stotram",
    body: `श्रीपाद श्रीवल्लभ त्वं सदैव।
श्रीदत्तास्मान्पाहि देवाधिदेव॥
भावग्राह्य क्लेशहारिन् सुकीर्ते।
घोरात्कष्टादुद्धरास्मान्नमस्ते॥ १ ॥

त्वं नो माता त्वं पिताऽप्तोऽधिपस्त्वं।
त्राता योगक्षेमकृत्सद्गुरूस्त्वं॥
त्वं सर्वस्वं नो प्रभो विश्वमूर्ते।
घोरात्कष्टादुद्धरास्मान्नमस्ते॥ २ ॥

पापं तापं व्याधिमाधिं च दैन्यं।
भीतिं क्लेशं त्वं हराशु त्वदन्यम्॥
त्रातारं नो वीक्ष्य ईशास्तजूर्ते।
घोरात्कष्टादुद्धरास्मान्नमस्ते॥ ३ ॥

नान्यस्त्राता नापि दाता न भर्ता।
त्वत्तो देव त्वं शरण्योऽकहर्ता॥
कुर्वात्रेयानुग्रहं पूर्णराते।
घोरात्कष्टादुद्धरास्मान्नमस्ते॥ ४ ॥

धर्मे प्रीतिं सन्मतिं देवभक्तिं।
सत्संगाप्तिं देहि भुक्तिं च मुक्तिम्॥
भावासक्तिं चाखिलानन्दमूर्ते।
घोरात्कष्टादुद्धरास्मान्नमस्ते॥ ५ ॥

श्लोकपञ्चकमेतद्यो लोकमङ्गलवर्धनम्।
प्रपठेन्नियतो भक्त्या स श्रीदत्तप्रियो भवेत्॥ ६ ॥

॥ इति श्रीमद् वासुदेवानन्द सरस्वती स्वामी विरचितं घोरकष्टोद्धरण स्तोत्रं सम्पूर्णम् ॥
॥ श्री गुरुदेव दत्त ॥`,
  },
];

type Announcement = {
  titleMr: string;
  titleEn: string;
  bodyMr: string;
  bodyEn: string;
};

const defaultAnnouncement: Announcement = {
  titleMr: "ताज्या सूचना",
  titleEn: "Live announcements",
  bodyMr: "दर गुरुवारी विशेष दर्शन · २३ डिसेंबर २०२६ वार्षिक यात्रा · महाप्रसाद उपलब्ध",
  bodyEn: "Thursday special darshan · Annual yatra on 23 Dec 2026 · Mahaprasad available",
};

const navItems = [
  { id: "story", mr: "इतिहास", en: "Story" },
  { id: "darshan", mr: "दर्शन व पूजा", en: "Darshan" },
  { id: "utsav", mr: "उत्सव", en: "Festivals" },
  { id: "committee", mr: "व्यवस्थापन व संपर्क", en: "Temple contact" },
  { id: "community", mr: "ग्रामस्थांचा सहभाग", en: "Community" },
  { id: "fair", mr: "यात्रा / जत्रा", en: "Fair" },
  { id: "gallery", mr: "छायाचित्र", en: "Gallery" },
  { id: "donation", mr: "देणगी", en: "Donate" },
  { id: "reach", mr: "कसे पोहोचाल", en: "Reach us" },
];

const galleryItems = [
  { src: images.shrine, mr: "औदुंबर वृक्षाखालील स्वयंभू दत्तमूर्ती", en: "The self-manifested Datta murti beneath the Audumbar tree" },
  { src: images.shrineClose, mr: "फुलांनी सजलेले स्वयंभू दर्शन", en: "A flower-adorned darshan of the shrine" },
  { src: images.sanctum, mr: "गाभाऱ्यातील मंगल दृश्य", en: "A sacred view inside the sanctum" },
  { src: images.prasad, mr: "भाविकांसाठी महाप्रसाद", en: "Mahaprasad served to devotees" },
];

const toDateKey = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const getUpcomingThursdays = (from = new Date(), count = 15) => {
  const today = new Date(from.getFullYear(), from.getMonth(), from.getDate(), 12);
  const daysUntilThursday = (4 - today.getDay() + 7) % 7;
  return Array.from({ length: count }, (_, index) => {
    const thursday = new Date(today);
    thursday.setDate(today.getDate() + daysUntilThursday + index * 7);
    return { date: toDateKey(thursday), type: "thursday" as const };
  });
};

const YATRA_DATES = [
  { date: "2026-12-23", mr: "बुधवार, २३ डिसेंबर २०२६", en: "Wednesday, 23 December 2026" },
  { date: "2027-12-13", mr: "सोमवार, १३ डिसेंबर २०२७", en: "Monday, 13 December 2027" },
  { date: "2028-12-01", mr: "शुक्रवार, १ डिसेंबर २०२८", en: "Friday, 1 December 2028" },
  { date: "2029-12-20", mr: "गुरुवार, २० डिसेंबर २०२९", en: "Thursday, 20 December 2029" },
  { date: "2030-12-09", mr: "सोमवार, ९ डिसेंबर २०३०", en: "Monday, 9 December 2030" },
  { date: "2031-12-28", mr: "रविवार, २८ डिसेंबर २०३१", en: "Sunday, 28 December 2031" },
];

const toMarathiDigits = (value: number) =>
  String(value).replace(/\d/g, (digit) => "०१२३४५६७८९"[Number(digit)]);

const getTodayISTKey = () =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

const getActiveYatraInfo = () => {
  const todayIST = getTodayISTKey();
  const active = YATRA_DATES.find((item) => item.date >= todayIST) ?? YATRA_DATES[YATRA_DATES.length - 1];
  const todayMs = Date.parse(`${todayIST}T00:00:00+05:30`);
  const targetMs = Date.parse(`${active.date}T00:00:00+05:30`);
  const daysLeft = Math.max(0, Math.round((targetMs - todayMs) / 86400000));
  const isToday = active.date === todayIST;
  return { ...active, daysLeft, isToday, year: active.date.slice(0, 4) };
};

const yatraFixedSlots = [
  { timeMr: "पहाटे ४:०० वाजता", timeEn: "4:00 AM", labelMr: "महाअभिषेक व आरती", labelEn: "Maha-abhishek & Aarti" },
  { timeMr: "सकाळी १०:०० वाजता", timeEn: "10:00 AM", labelMr: "कावड अभिषेक व पालखी मिरवणूक (मंदिर परिसर ते गाव मार्ग)", labelEn: "Kavad Abhishek & Palkhi / Procession (Temple premises & village route)" },
  { timeMr: "दुपारी १२:३० वाजता", timeEn: "12:30 PM", labelMr: "महाआरती", labelEn: "Maha-aarti" },
  { timeMr: "दुपारी १:०० ते ४:००", timeEn: "1:00 PM – 4:00 PM", labelMr: "महाप्रसाद (सर्व भाविकांसाठी)", labelEn: "Mahaprasad (for all devotees)" },
];

const yatraSchedule = [
  {
    dayMr: "मुख्य यात्रा दिवस (मार्गशीर्ष पौर्णिमा)",
    dayEn: "Main Yatra Day (Margashirsha Purnima)",
    windowMr: "पहाटे ४:०० ते रात्री ९:००",
    windowEn: "4:00 AM to 9:00 PM",
    slots: yatraFixedSlots,
  },
];

const formatEventDate = (date: string, lang: Lang) => {
  const value = new Date(`${date}T12:00:00`);
  return new Intl.DateTimeFormat(lang === "mr" ? "mr-IN" : "en-IN", { day: "numeric", month: "short", year: "numeric" }).format(value);
};

function SectionHeading({ eyebrow, title, copy, lang }: { eyebrow: string; title: string; copy?: string; lang: Lang }) {
  return (
    <div className="mb-6 max-w-2xl">
      <div className="mb-3 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.25em] text-[var(--accent-dark)]">
        <span className="h-px w-8 bg-[var(--accent)]" />
        {eyebrow}
      </div>
      <h2 className="font-display text-4xl leading-tight text-[var(--primary-dark)] md:text-5xl">{title}</h2>
      {copy ? <p className="mt-4 text-[15px] leading-8 text-[var(--muted-text)]">{copy}</p> : null}
    </div>
  );
}

function YatraScheduleModal({ lang, onClose }: { lang: Lang; onClose: () => void }) {
  return (
    <div className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[var(--overlay)]/85 p-4 backdrop-blur-md" role="dialog" aria-modal="true" aria-label="Two-day annual yatra schedule" onClick={onClose}>
      <div className="yatra-schedule-modal relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-[2rem] bg-[var(--surface)] p-6 text-[var(--primary-dark)] shadow-2xl md:p-9" onClick={(event) => event.stopPropagation()}>
        <button onClick={onClose} className="absolute right-4 top-4 rounded-full border border-[var(--border)] bg-[var(--surface)] p-2" aria-label="Close annual yatra schedule"><X size={20} /></button>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent-dark)]"><Bi lang={lang} mr="२३ डिसेंबर २०२६ · बुधवार" en="23 December 2026 · Wednesday" /></p>
        <h2 className="mt-2 pr-10 font-display text-3xl text-[var(--primary-dark)] md:text-4xl"><Bi lang={lang} mr="वार्षिक यात्रेचे दोन दिवसांचे वेळापत्रक" en="Two-day annual yatra schedule" /></h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--muted-text)]"><Bi lang={lang} mr="अधिकृत पोस्टरनुसार २३ व २४ डिसेंबर २०२६ रोजी होणाऱ्या यात्रेचा संपूर्ण कार्यक्रम येथे क्रमाने पाहता येईल." en="Scroll through the confirmed programme for the yatra on 23 and 24 December 2026, as shared in the official poster." /></p>
        <figure className="mt-6 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-warm)] p-2">
          <img src={yatraPoster} alt="दत्त जयंती उत्सव २०२६ अधिकृत यात्रा वेळापत्रक" loading="lazy" decoding="async" className="mx-auto max-h-[62vh] w-auto max-w-full rounded-xl object-contain" />
          <figcaption className="px-2 pb-1 pt-2 text-center text-xs font-semibold text-[var(--muted-text)]"><Bi lang={lang} mr="दत्त जयंती उत्सव २०२६ · अधिकृत वेळापत्रक" en="Datta Jayanti Utsav 2026 · Official schedule poster" /></figcaption>
        </figure>
        <div className="yatra-schedule mt-7 grid gap-5 md:grid-cols-2">{yatraSchedule.map((day) => <article key={day.dayEn} className="rounded-3xl border border-[var(--border)] bg-[var(--surface-warm)] p-5 md:p-6"><div className="border-b border-[var(--border)] pb-4"><p className="font-display text-2xl text-[var(--primary-dark)]"><Bi lang={lang} mr={day.dayMr} en={day.dayEn} /></p><p className="mt-1 text-xs font-bold text-[var(--accent-dark)]"><Bi lang={lang} mr={day.windowMr} en={day.windowEn} /></p></div><div className="mt-5 space-y-4">{day.slots.map((slot) => <div key={slot.timeEn} className="flex gap-3"><span className="mt-0.5 min-w-[5rem] text-[11px] font-bold leading-5 text-[var(--accent-dark)]"><Bi lang={lang} mr={slot.timeMr} en={slot.timeEn} /></span><span className="border-l border-[var(--accent-border)]/50 pl-3 text-sm leading-6 text-[var(--muted-text)]"><Bi lang={lang} mr={slot.labelMr} en={slot.labelEn} /></span></div>)}</div></article>)}</div>
        <div className="mt-5 rounded-2xl border border-[var(--accent-border)]/45 bg-[var(--surface-accent)] p-4 text-sm font-semibold leading-7 text-[var(--primary-dark)]"><Bi lang={lang} mr="खिचडी महाप्रसाद: पहाटे ४ ते रात्री ८ वाजेपर्यंत सुरू राहील." en="Khichdi mahaprasad: served continuously from 4:00 AM to 8:00 PM." /></div>
        <div className="mt-6 rounded-2xl bg-[var(--primary-dark)] p-5 text-[var(--cream-strong)]"><p className="text-xs leading-6 text-[var(--cream-muted)]"><Bi lang={lang} mr="अंतिम कार्यक्रमासाठी देवस्थान कमिटीशी संपर्क साधावा." en="Please contact the temple committee for the confirmed final programme." /></p><a href="tel:9775757375" className="mt-2 inline-flex items-center gap-2 font-display text-xl"><Phone size={16} /> 9775757375</a></div>
      </div>
    </div>
  );
}

function Pill({ children, tone = "light" }: { children: React.ReactNode; tone?: "light" | "dark" }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-semibold tracking-wide ${tone === "dark" ? "bg-white/10 text-[#f7e6bc]" : "bg-[var(--surface-accent)] text-[#7a4d1c]"}`}>
      {children}
    </span>
  );
}

export default function Home() {
  const activeYatra = getActiveYatraInfo();
  const [lang, setLang] = useState<Lang>("mr");
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuRendered, setMenuRendered] = useState(false);
  const [lightbox, setLightbox] = useState<(typeof galleryItems)[number] | null>(null);
  const [vachhalaOpen, setVachhalaOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [largeText, setLargeText] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [yatraOpen, setYatraOpen] = useState(false);
  const [yatraScheduleOpen, setYatraScheduleOpen] = useState(false);
  const [committeeOpen, setCommitteeOpen] = useState(false);
  const [announcementOpen, setAnnouncementOpen] = useState(false);
  const [announcementUnlocked, setAnnouncementUnlocked] = useState(false);
  const [announcementCode, setAnnouncementCode] = useState("");
  const [announcementCodeError, setAnnouncementCodeError] = useState(false);
  const [aartiOpen, setAartiOpen] = useState(false);
  const [announcement, setAnnouncement] = useState<Announcement>(defaultAnnouncement);
  const [announcementDraft, setAnnouncementDraft] = useState<Announcement>(defaultAnnouncement);
  const [enquirySent, setEnquirySent] = useState(false);
  const [communityNotice, setCommunityNotice] = useState(false);
  const [receiptRequested, setReceiptRequested] = useState(false);
  const [receiptOpen, setReceiptOpen] = useState(false);
  const [upiCopied, setUpiCopied] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [navScrolled, setNavScrolled] = useState(false);
  const [thursdaysOpen, setThursdaysOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("story");
  const navRef = useRef<HTMLElement | null>(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });
  const [calendarDay, setCalendarDay] = useState(() => new Date());
  const upcomingThursdays = useMemo(() => getUpcomingThursdays(calendarDay), [calendarDay]);

  useEffect(() => {
    const saved = window.localStorage.getItem("gurudev-lang");
    if (saved === "mr" || saved === "en") setLang(saved);
    const savedAnnouncement = window.localStorage.getItem("gurudev-announcement");
    if (savedAnnouncement) {
      try {
        const parsed = JSON.parse(savedAnnouncement) as Partial<Announcement>;
        if (parsed.titleMr && parsed.titleEn && parsed.bodyMr && parsed.bodyEn) setAnnouncement({ ...defaultAnnouncement, ...parsed });
      } catch {
        window.localStorage.removeItem("gurudev-announcement");
      }
    }

    const sections = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"));
    let frame = 0;
    const updateFromScroll = () => {
      frame = 0;
      const scrollY = window.scrollY;
      const nextShowTop = scrollY > 600;
      const nextNavScrolled = scrollY > 32;
      setShowTop((value) => (value === nextShowTop ? value : nextShowTop));
      setNavScrolled((value) => (value === nextNavScrolled ? value : nextNavScrolled));
      const marker = scrollY + 150;
      const current = [...sections].reverse().find((section) => section.offsetTop <= marker);
      if (current) setActiveNav((value) => (value === current.id ? value : current.id));
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateFromScroll);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    updateFromScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const refreshTimer = window.setInterval(() => setCalendarDay(new Date()), 60_000);
    return () => window.clearInterval(refreshTimer);
  }, []);

  useEffect(() => {
    const updateIndicator = () => {
      const link = navRef.current?.querySelector<HTMLElement>(`[data-nav-id="${activeNav}"]`);
      const parent = navRef.current?.getBoundingClientRect();
      const rect = link?.getBoundingClientRect();
      if (parent && rect) setIndicator({ left: rect.left - parent.left, width: rect.width });
    };
    updateIndicator();
    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [activeNav, lang]);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main section"));
    sections.forEach((section) => section.classList.add("reveal-ready"));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.08 });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem("gurudev-lang", lang);
  }, [lang]);

  useEffect(() => {
    if (menuOpen || vachhalaOpen || yatraOpen || yatraScheduleOpen || announcementOpen || aartiOpen) {
      setMenuRendered(true);
      document.body.style.overflow = "hidden";
      return () => { document.body.style.overflow = ""; };
    }
    document.body.style.overflow = "";
    const timer = window.setTimeout(() => setMenuRendered(false), 380);
    return () => window.clearTimeout(timer);
  }, [menuOpen, vachhalaOpen, yatraOpen, yatraScheduleOpen, announcementOpen, aartiOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightbox(null);
      if (event.key === "Escape") setMenuOpen(false);
      if (event.key === "Escape") setVachhalaOpen(false);
      if (event.key === "Escape") setYatraOpen(false);
      if (event.key === "Escape") setYatraScheduleOpen(false);
      if (event.key === "Escape") setAnnouncementOpen(false);
      if (event.key === "Escape") setAartiOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const shareText = useMemo(
    () =>
      lang === "mr"
        ? "स्वयंभू श्री गुरुदेव दत्त देवस्थान, शिंगवे केशव — दर्शन, इतिहास व माहितीसाठी भेट द्या."
        : "Swayambhu Shri Gurudev Datta Devasthan, Shingave Keshav — history, darshan and visitor information.",
    [lang],
  );

  const toggleLang = () => setLang((value) => (value === "mr" ? "en" : "mr"));

  const [noticeUpdatedAt, setNoticeUpdatedAt] = useState<string>("");
  const [noticeSaving, setNoticeSaving] = useState(false);
  const [noticeError, setNoticeError] = useState<string>("");
  const [noticeSuccess, setNoticeSuccess] = useState<string>("");
  const [marqueePaused, setMarqueePaused] = useState(false);

  useEffect(() => {
    if (!GOOGLE_APPS_SCRIPT_WEB_APP_URL || GOOGLE_APPS_SCRIPT_WEB_APP_URL === "YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE") {
      return;
    }
    let cancelled = false;
    fetch(GOOGLE_APPS_SCRIPT_WEB_APP_URL)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data && (data.marathiNotice || data.englishNotice)) {
          setAnnouncement((prev) => ({
            ...prev,
            bodyMr: data.marathiNotice || prev.bodyMr,
            bodyEn: data.englishNotice || prev.bodyEn,
          }));
          if (data.updatedAt) setNoticeUpdatedAt(String(data.updatedAt));
        }
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, []);

  const openAnnouncementEditor = () => {
    setAnnouncementDraft(announcement);
    setAnnouncementCode("");
    setNoticeError("");
    setAnnouncementOpen(true);
  };

  const publishNotice = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNoticeError("");
    setNoticeSuccess("");
    if (!GOOGLE_APPS_SCRIPT_WEB_APP_URL || GOOGLE_APPS_SCRIPT_WEB_APP_URL === "YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE") {
      setNoticeError(
        lang === "mr"
          ? "Google Apps Script Web App URL सेट केलेला नाही. कृपया Code.gs डिप्लॉय करून URL जोडा."
          : "Google Apps Script Web App URL is not configured yet. Please deploy Code.gs and set the URL."
      );
      return;
    }
    setNoticeSaving(true);
    try {
      const response = await fetch(GOOGLE_APPS_SCRIPT_WEB_APP_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          secretCode: announcementCode,
          marathiNotice: announcementDraft.bodyMr,
          englishNotice: announcementDraft.bodyEn,
        }),
      });
      const result = await response.json();
      if (!response.ok || !result?.ok) {
        setNoticeError(
          result?.error ||
            (lang === "mr" ? "अवैध गुप्त कोड किंवा सर्व्हर त्रुटी." : "Invalid secret code or server error.")
        );
        return;
      }
      setAnnouncement(announcementDraft);
      setNoticeUpdatedAt(result.updatedAt || new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }));
      setAnnouncementCode("");
      setAnnouncementOpen(false);
      setNoticeSuccess(lang === "mr" ? "सूचना यशस्वीरित्या प्रकाशित झाली!" : "Notice published successfully!");
      window.setTimeout(() => setNoticeSuccess(""), 5000);
    } catch {
      setNoticeError(lang === "mr" ? "नेटवर्क त्रुटी. कृपया पुन्हा प्रयत्न करा." : "Network error. Please try again.");
    } finally {
      setNoticeSaving(false);
    }
  };

  const shareWebsite = async () => {
    const url = window.location.href;
    if (navigator.share) {
      await navigator.share({ title: "स्वयंभू श्री गुरुदेव दत्त देवस्थान", text: shareText, url }).catch(() => undefined);
      return;
    }
    await navigator.clipboard?.writeText(`${shareText} ${url}`);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const copyUpi = async () => {
    await navigator.clipboard?.writeText(officialUpiId);
    setUpiCopied(true);
    window.setTimeout(() => setUpiCopied(false), 2200);
  };

  const addToCalendar = (event: { date: string; type: string }) => {
    const fair = event.type === "fair";
    const start = event.date.replaceAll("-", "");
    const end = fair ? "20261224" : event.date.replaceAll("-", "");
    const title = fair ? "देवस्थानची वार्षिक यात्रा / Temple Annual Yatra" : "गुरुवार विशेष दर्शन / Thursday Darshan";
    const details = fair ? "Annual yatra at Swayambhu Shri Gurudev Datta Devasthan, Shingave Keshav. Confirm timings with the committee." : "Special Thursday darshan at Swayambhu Shri Gurudev Datta Devasthan, Shingave Keshav.";
    window.open(`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${start}/${end}&details=${encodeURIComponent(details)}&location=${encodeURIComponent("Shingave Keshav (Dattache), Pathardi, Ahilyanagar 414501")}`, "_blank", "noopener,noreferrer");
  };

  const playStory = () => {
    if (!("speechSynthesis" in window)) return;
    if (speaking) { window.speechSynthesis.cancel(); setSpeaking(false); return; }
    const text = "ब्रह्मकुमारी वच्छला आक्का यांच्या परंपरागत कथेनुसार, १९६३ मध्ये वयाच्या दहाव्या वर्षी उंबराच्या झाडाजवळ श्री गुरुदेव दत्त त्यांना प्रकाशरूपाने प्रकट झाले. त्या दिवसापासून त्यांनी अखंड पूजा आणि सेवा केली. शिंगवे केशव येथील हे स्थान श्रद्धा, सेवा आणि समाधानाचे केंद्र आहे.";
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "mr-IN";
    utterance.rate = .86;
    utterance.onend = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const submitEnquiry = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = `Temple enquiry\nName: ${data.get("name")}\nPhone: ${data.get("phone")}\nRequest: ${data.get("service")}\nMessage: ${data.get("message")}`;
    window.open(`https://wa.me/919775757375?text=${encodeURIComponent(body)}`, "_blank", "noopener,noreferrer");
    setEnquirySent(true);
  };

  const submitCommunityContribution = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setCommunityNotice(true);
    event.currentTarget.reset();
  };

  const submitReceiptRequest = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = `Donation receipt request\nDonor name: ${data.get("receiptName")}\nMobile number: ${data.get("receiptPhone")}\nAmount: ₹${data.get("receiptAmount")}\nPayment date: ${data.get("receiptDate")}\nUTR / transaction ID: ${data.get("receiptUtr")}`;
    window.open(`https://wa.me/919775757375?text=${encodeURIComponent(body)}`, "_blank", "noopener,noreferrer");
    setReceiptRequested(true);
  };

  return (
    <div className={`min-h-screen overflow-x-hidden bg-[var(--background)] text-[var(--text)] ${largeText ? "large-text" : ""} ${highContrast ? "high-contrast" : ""}`}>
      <a href="#main-content" className="skip-link">
        <Bi lang={lang} mr="मुख्य मजकुराकडे जा" en="Skip to content" />
      </a>

      <header className="relative isolate overflow-x-clip bg-[var(--primary-dark)] text-[#fff8e9]">
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_12%,rgba(215,168,76,.25),transparent_28%),linear-gradient(115deg,var(--primary-dark)_0%,var(--primary)_48%,#35100f_100%)]" />
          <div className="absolute -right-24 top-14 h-80 w-80 rounded-full border border-[var(--gold-glow)]/20 bg-[var(--gold-glow)]/5 blur-2xl" />
          <div className="absolute bottom-0 left-0 h-52 w-full opacity-25 [background-image:linear-gradient(135deg,transparent_48%,var(--accent)_49%,var(--accent)_51%,transparent_52%)] [background-size:28px_28px]" />
        </div>

        <div className={`temple-navbar mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-4 sm:px-5 sm:py-5 lg:px-10 ${navScrolled ? "is-scrolled" : ""}`}>
          <a href="#top" className="group flex min-w-0 items-center gap-2 sm:gap-3" aria-label="Home">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--gold-border)]/50 bg-[var(--accent)]/10 font-display text-lg text-[var(--accent-light)] shadow-[0_0_30px_rgba(215,168,76,.15)] sm:h-11 sm:w-11 sm:text-xl">ॐ</span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate font-display text-base text-[#f9e2ab] sm:text-lg">श्री गुरुदेव दत्त</span>
              <span className="block truncate text-[10px] uppercase tracking-[0.18em] text-[#d5b978] sm:tracking-[0.24em]">Shingave Keshav</span>
            </span>
          </a>

          <nav ref={navRef} className="temple-desktop-nav relative hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
            <span className="nav-active-indicator" aria-hidden="true" style={{ transform: `translateX(${indicator.left}px)`, width: indicator.width }} />
            {navItems.map((item) => (
              <a key={item.id} data-nav-id={item.id} href={`#${item.id}`} className={`temple-nav-link text-[13px] text-[#f4dfb2]/80 transition hover:text-white ${activeNav === item.id ? "is-active" : ""}`}>
                <Bi lang={lang} mr={item.mr} en={item.en} />
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button onClick={() => setLargeText((value) => !value)} className="hidden rounded-full border border-[var(--accent-border)]/40 p-2 text-[var(--cream-light)] transition hover:bg-white/10 lg:inline-flex" aria-label={largeText ? "Use normal text size" : "Increase text size"} aria-pressed={largeText}><Accessibility size={15} /></button>
            <button onClick={() => setHighContrast((value) => !value)} className="hidden rounded-full border border-[var(--accent-border)]/40 p-2 text-[var(--cream-light)] transition hover:bg-white/10 lg:inline-flex" aria-label={highContrast ? "Use normal contrast" : "Increase contrast"} aria-pressed={highContrast}><Highlighter size={15} /></button>
            <button onClick={toggleLang} className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--accent-border)]/40 px-2.5 py-2 text-[13px] font-semibold text-[var(--cream-light)] transition hover:bg-white/10 sm:px-3" aria-label="Change language">
              <Languages size={15} />
              <Bi lang={lang} mr="English" en="मराठी" />
            </button>
            <a href="#donation" className="hidden rounded-full bg-[var(--accent)] px-4 py-2.5 text-xs font-bold text-[var(--primary-dark)] shadow-lg shadow-[#2b0b0a]/20 transition hover:-translate-y-0.5 hover:bg-[var(--accent-light)] lg:inline-flex">
              <Bi lang={lang} mr="देणगी द्या" en="Donate" />
            </a>
            <button onClick={() => setMenuOpen((open) => !open)} className="mobile-menu-toggle inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[var(--accent-border)]/40 p-2.5 text-[var(--cream-light)] lg:hidden" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="mobile-navigation-drawer">
              <span className={`mobile-menu-icon ${menuOpen ? "is-open" : ""}`}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</span>
            </button>
          </div>
        </div>

        {menuRendered ? (
          <div className={`mobile-menu-layer ${menuOpen ? "is-open" : "is-closing"}`} onClick={() => setMenuOpen(false)}>
            <div id="mobile-navigation-drawer" className="mobile-menu-drawer" onClick={(event) => event.stopPropagation()}>
              <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
                <div><p className="font-display text-xl text-[#ffe3a3]"><Bi lang={lang} mr="मंदिर मेनू" en="Temple menu" /></p><p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#d7b979]">Shingave Keshav</p></div>
                <button onClick={() => setMenuOpen(false)} className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-white/15 p-2 text-[var(--cream-light)]" aria-label="Close navigation"><X size={19} /></button>
              </div>
              <nav aria-label="Mobile navigation">
                <div className="grid gap-1">
              {navItems.map((item) => (
                <a key={item.id} href={`#${item.id}`} onClick={() => setMenuOpen(false)} className="mobile-menu-item rounded-xl px-3 py-3 text-base font-semibold text-[var(--cream-light)] hover:bg-white/10">
                  <Bi lang={lang} mr={item.mr} en={item.en} />
                </a>
              ))}
                  <div className="mt-4 grid gap-2 border-t border-white/10 pt-4">
                    <a href="#donation" onClick={() => setMenuOpen(false)} className="flex min-h-[44px] items-center justify-center rounded-xl bg-[var(--accent)] px-4 py-3 text-sm font-bold text-[var(--primary-dark)]">
                      <Bi lang={lang} mr="देणगी द्या" en="Donate" />
                    </a>
                    <div className="grid grid-cols-2 gap-2">
                      <button type="button" onClick={() => setLargeText((value) => !value)} className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/15 px-3 py-2.5 text-sm font-semibold text-[var(--cream-light)]" aria-pressed={largeText}>
                        <Accessibility size={16} />
                        <Bi lang={lang} mr="मोठा मजकूर" en="Large text" />
                      </button>
                      <button type="button" onClick={() => setHighContrast((value) => !value)} className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/15 px-3 py-2.5 text-sm font-semibold text-[var(--cream-light)]" aria-pressed={highContrast}>
                        <Highlighter size={16} />
                        <Bi lang={lang} mr="उच्च कॉन्ट्रास्ट" en="Contrast" />
                      </button>
                    </div>
                    <button onClick={toggleLang} className="mobile-menu-item flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 px-3 py-3 text-left text-base font-semibold text-[var(--cream-light)]"><Languages size={17} /><Bi lang={lang} mr="English मध्ये पहा" en="मराठीत पहा" /></button>
                  </div>
                </div>
              </nav>
            </div>
          </div>
        ) : null}

        <div id="top" className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-14 pt-12 lg:grid-cols-[1.05fr_.95fr] lg:px-10 lg:pb-20 lg:pt-16">
          <div className="hero-copy max-w-2xl">
            <div className="hero-reveal mb-5 flex flex-wrap gap-2">
              <Pill tone="dark"><Sparkles size={13} /><Bi lang={lang} mr="स्वयंभू स्थान" en="Self-manifested shrine" /></Pill>
              <Pill tone="dark"><CalendarDays size={13} /><Bi lang={lang} mr="दर गुरुवारी दर्शन" en="Thursday darshan" /></Pill>
            </div>
            <p className="hero-reveal hero-eyebrow mb-4 font-display text-xl text-[#d7aa55]">•|| श्री गुरुदेव दत्त ||•</p>
            <h1 className="hero-reveal hero-title max-w-3xl font-display text-5xl leading-[1.08] tracking-[-0.03em] text-[var(--cream)] sm:text-6xl lg:text-8xl">
              <Bi lang={lang} mr="स्वयंभू श्री गुरुदेव दत्त देवस्थान" en="Swayambhu Shri Gurudev Datta Devasthan" />
            </h1>
            <div className="hero-reveal mt-6 flex items-center gap-3 text-sm font-semibold text-[var(--gold-muted)]">
              <MapPin size={17} />
              <span><Bi lang={lang} mr="शिंगवे केशव (दत्ताचे) · ता. पाथर्डी · जि. अहिल्यानगर — ४१४५०१" en="Shingave Keshav (Dattache) · Pathardi · Ahilyanagar — 414501" /></span>
            </div>
            <p className="hero-reveal mt-7 max-w-xl text-[16px] leading-8 text-[var(--cream-muted)]/75">
              <Bi lang={lang} mr="उंबराच्या सावलीत दत्तगुरूंनी प्रकाशरूपाने दर्शन दिलेले हे श्रद्धास्थान — दर गुरुवारी असंख्य भाविकांच्या भक्तीने उजळते." en="A sacred place where Dattaguru is believed to have appeared as light beneath the Audumbar tree — illuminated by the devotion of countless visitors every Thursday." />
            </p>
            <div className="hero-reveal hero-actions mt-9 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:gap-3">
              <a href="#darshan" className="group inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-4 py-3 text-sm font-bold text-[var(--primary-dark)] transition hover:-translate-y-1 hover:bg-[var(--accent-light)] sm:w-auto sm:gap-3 sm:px-5 sm:py-3.5">
                <Bi lang={lang} mr="दर्शनाची माहिती" en="Darshan information" /><ArrowRight size={17} className="transition group-hover:translate-x-1" />
              </a>
              <a href="#story" className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#edcf91]/35 px-4 py-3 text-sm font-semibold text-[var(--cream-muted)] transition hover:bg-white/10 sm:w-auto sm:px-5 sm:py-3.5">
                <ScrollText size={17} /><Bi lang={lang} mr="देवस्थानाबद्दल" en="About the temple" /><ArrowUpRight size={15} />
              </a>
              <button type="button" onClick={() => setYatraScheduleOpen(true)} className="col-span-2 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[var(--accent)]/55 bg-[var(--accent)]/10 px-5 py-3 text-sm font-semibold text-[var(--cream-muted)] transition hover:-translate-y-1 hover:bg-[var(--accent)]/20 sm:col-span-1 sm:w-auto sm:py-3.5">
                <CalendarDays size={17} /><Bi lang={lang} mr="वार्षिक यात्रा" en="Annual yatra" /><ArrowUpRight size={15} />
              </button>
            </div>
          </div>

          <div className="hero-image-wrap relative mx-auto w-full max-w-[520px] lg:justify-self-end">
            <div className="absolute -inset-5 rounded-[2rem] border border-[var(--gold-border)]/20 bg-[var(--accent)]/10 blur-sm" />
            <div className="hero-deity-card relative overflow-hidden rounded-[1.8rem] border border-[#e4c47e]/35 bg-[var(--primary-deep)] p-2 shadow-2xl shadow-[var(--primary-deep)]/40" aria-label="Temple image gallery">
              <div className="hero-slider-viewport aspect-[4/5] w-full rounded-[1.35rem]" aria-live="polite">
                <img src={heroImage.src} alt={heroImage.alt} fetchPriority="high" decoding="async" className="h-full w-full object-cover object-center" />
              </div>
              <div className="absolute inset-x-8 bottom-8 rounded-2xl border border-white/20 bg-[#3e1712]/70 p-4 backdrop-blur-md">
                <p className="font-display text-xl text-[#ffe6a9]"><Bi lang={lang} mr={heroImage.labelMr} en={heroImage.labelEn} /></p>
                <p className="mt-1 text-xs text-[#f9e7bd]/70"><Bi lang={lang} mr="श्रद्धा · सेवा · समाधान" en="Faith · service · serenity" /></p>
              </div>
            </div>
            <div className="hero-faith-badge absolute -bottom-10 left-4 z-10 hidden rounded-2xl border border-[var(--accent)]/30 bg-[var(--cream)] px-5 py-4 text-[var(--primary-dark)] shadow-xl sm:block">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--accent-dark)]"><Bi lang={lang} mr="भाविकांचे श्रद्धास्थान" en="A place of faith" /></p>
              <p className="mt-1 font-display text-xl"><Bi lang={lang} mr="राम कृष्ण हरी" en="Ram Krishna Hari" /></p>
            </div>
          </div>
        </div>
      </header>

      <section className="announcement-strip border-b border-[#d9b56c]/40 bg-[var(--cream-banner)] px-4 py-3 text-[var(--primary-dark)] sm:px-5 lg:px-10" aria-label="Temple announcements">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <Bell className="shrink-0 text-[var(--accent-dark)]" size={18} />
              <span className="text-[13px] font-bold uppercase tracking-[0.12em] text-[var(--accent-dark)]">
                <Bi lang={lang} mr="सूचना फलक" en="Notice Board" />
              </span>
              {noticeUpdatedAt ? (
                <span className="rounded-full border border-[var(--accent-dark)]/25 bg-white/60 px-2.5 py-0.5 text-[13px] font-medium text-[var(--muted-text)]">
                  <Bi lang={lang} mr={`अद्यतनित: ${noticeUpdatedAt}`} en={`Updated on: ${noticeUpdatedAt}`} />
                </span>
              ) : null}
              {noticeSuccess ? (
                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[13px] font-bold text-emerald-800">
                  {noticeSuccess}
                </span>
              ) : null}
            </div>

            {/* Left-to-right marquee ticker */}
            <div className="mt-1.5 w-full overflow-hidden rounded-xl border border-[#c89b3c]/70 bg-[#fce08b] px-3 py-1.5 shadow-inner">
              {/* @ts-expect-error marquee is a legacy HTML element supported by browsers */}
              <marquee
                direction="left"
                behavior="scroll"
                scrollamount="5"
                onMouseEnter={(e: React.MouseEvent<HTMLElement>) => (e.currentTarget as unknown as { stop: () => void }).stop?.()}
                onMouseLeave={(e: React.MouseEvent<HTMLElement>) => (e.currentTarget as unknown as { start: () => void }).start?.()}
                className="block text-[14px] font-semibold leading-relaxed"
              >
                {announcement.bodyMr} &nbsp;•&nbsp; {announcement.bodyEn}
              {/* @ts-expect-error marquee closing tag */}
              </marquee>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:flex sm:shrink-0 sm:flex-wrap">
            <button onClick={() => setYatraOpen(true)} className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[var(--primary-dark)] px-3.5 py-2.5 text-[13px] font-bold text-[var(--cream-banner)] transition hover:bg-[var(--primary)] sm:w-auto sm:px-4" aria-haspopup="dialog">
              <CalendarDays size={16} /><Bi lang={lang} mr="यात्रा माहिती" en="Yatra details" />
            </button>
            <button onClick={openAnnouncementEditor} className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[var(--accent-dark)]/40 px-3.5 py-2.5 text-[13px] font-bold text-[var(--accent-dark)] transition hover:bg-white/60 sm:w-auto sm:px-4" aria-haspopup="dialog">
              <Pencil size={15} /><Bi lang={lang} mr="सूचना संपादित करा" en="Edit notice" />
            </button>
            <button onClick={() => setCommitteeOpen(true)} className="col-span-2 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[var(--primary-dark)]/30 bg-white/70 px-4 py-2.5 text-[13px] font-bold text-[var(--primary-dark)] transition hover:bg-white sm:col-span-1 sm:w-auto" aria-haspopup="dialog">
              <Users size={15} /><Bi lang={lang} mr="कार्यकारी माहिती" en="Committee Details" />
            </button>
          </div>
        </div>
      </section>

      <main id="main-content">
        <section className="quick-actions-section mx-auto max-w-7xl px-5 pt-6 lg:px-10">
          <div className="quick-actions-grid grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <a href="#darshan" className="quick-action-card quick-action-darshan"><Clock3 size={20} /><span><strong><Bi lang={lang} mr="दर्शन वेळ" en="Darshan hours" /></strong><small><Bi lang={lang} mr="सकाळी ५:३० ते रात्री ९:००" en="5:30 AM – 9:00 PM" /></small></span><ArrowUpRight size={15} /></a>
            <a href="#fair" className="quick-action-card quick-action-yatra"><CalendarDays size={20} /><span><strong><Bi lang={lang} mr="वार्षिक यात्रा" en="Annual yatra" /></strong><small><Bi lang={lang} mr="२३ डिसेंबर २०२६" en="23 December 2026" /></small></span><ArrowUpRight size={15} /></a>
            <a href="tel:9775757375" className="quick-action-card quick-action-call"><Phone size={20} /><span><strong><Bi lang={lang} mr="मंदिराशी संपर्क" en="Call the temple" /></strong><small>9775757375</small></span><ArrowUpRight size={15} /></a>
            <a href={mapsUrl} target="_blank" rel="noreferrer" className="quick-action-card quick-action-map"><MapPin size={20} /><span><strong><Bi lang={lang} mr="मार्ग पहा" en="Open directions" /></strong><small><Bi lang={lang} mr="Google Maps" en="Google Maps" /></small></span><ExternalLink size={15} /></a>
          </div>
        </section>
        <section className="info-strip relative z-10 mx-auto mt-4 max-w-7xl px-5 lg:px-10">
          <div className="grid gap-3 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-3 shadow-[0_20px_70px_rgba(77,24,20,.12)] md:grid-cols-3">
            {[
              { icon: <Clock3 size={20} />, title: { mr: "आरती वेळ", en: "Aarti timings" }, value: { mr: "सकाळी ६:०० · सायंकाळी ७:००", en: "6:00 AM · 7:00 PM" } },
              { icon: <Users size={20} />, title: { mr: "भक्तांसाठी सोय", en: "Devotee facilities" }, value: { mr: "निवास व भोजन उपलब्ध", en: "Stay & food available" } },
              { icon: <Phone size={20} />, title: { mr: "आधी संपर्क करा", en: "Contact in advance" }, value: { mr: "1. आशिष थिगळे सर · ८७६६९ ८८०८०", en: "1. Ashish Thigale Sir · 87669 88080" }, href: "tel:8766988080" },
            ].map((item) => {
              const content = (
                <>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#f6ecd8] text-[var(--accent-dark)]">{item.icon}</span>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--accent-dark)]"><Bi lang={lang} mr={item.title.mr} en={item.title.en} /></p>
                    <p className="mt-1 text-sm font-semibold text-[var(--primary-dark)]"><Bi lang={lang} mr={item.value.mr} en={item.value.en} /></p>
                  </div>
                </>
              );
              return item.href ? (
                <a key={item.title.en} href={item.href} className="info-card flex items-center gap-4 rounded-2xl px-4 py-4 transition hover:bg-[var(--surface-warm-light)] md:px-6">
                  {content}
                </a>
              ) : (
                <div key={item.title.en} className="info-card flex items-center gap-4 rounded-2xl px-4 py-4 md:px-6">
                  {content}
                </div>
              );
            })}
          </div>
        </section>

        <section id="story" className="story-section content-container px-5 py-12 lg:px-10 lg:py-16">
          <div className="grid items-start gap-10 lg:grid-cols-[.85fr_1.15fr]">
            <div className="relative lg:sticky lg:top-24">
              <SectionHeading lang={lang} eyebrow={lang === "mr" ? "कथा आणि परंपरा" : "Story & tradition"} title={lang === "mr" ? "स्वयंभू दर्शनाची कथा" : "The story of the divine appearance"} copy={lang === "mr" ? "उंबराच्या सावलीतून दत्तगुरूंचे दर्शन झाल्याची ही पवित्र परंपरा भक्तांच्या श्रद्धेतून पिढ्यान्‌पिढ्या जपली जाते." : "The sacred tradition of Dattaguru appearing beneath the Audumbar tree has been carried through generations by the faith of devotees."} />
              <button onClick={() => setVachhalaOpen(true)} className="story-profile-card group flex w-full items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none">
                <img src={images.portrait} alt="ब्रह्मकुमारी वच्छला आक्का" loading="lazy" decoding="async" className="h-16 w-16 rounded-2xl object-cover object-top" />
                <div>
                  <p className="font-display text-lg text-[var(--primary-dark)]"><Bi lang={lang} mr="ब्रह्मकुमारी वच्छला आक्का" en="Brahmakumari Vachhala Akka" /></p>
                  <p className="mt-1 text-xs text-[var(--muted-text)]"><Bi lang={lang} mr="स्थानाची सेवाभावी परंपरा" en="A devoted voice of the shrine's tradition" /></p>
                  <p className="mt-2 text-xs font-bold text-[var(--accent-dark)]"><Bi lang={lang} mr="पूर्ण माहिती वाचा →" en="Read full profile →" /></p>
                </div>
              </button>
              <div className="mt-5 rounded-2xl border border-[var(--border)] bg-[var(--surface-warm-light)] p-5 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-dark)]">
                  <Bi lang={lang} mr="१९६३ · स्थानाची वैशिष्ट्ये" en="1963 · Shrine Highlights" />
                </p>
                <ul className="mt-3 space-y-2.5 text-sm leading-6 text-[var(--muted-text)]">
                  <li className="flex items-start gap-2">
                    <Sparkles size={16} className="mt-1 shrink-0 text-[var(--accent-dark)]" />
                    <span><Bi lang={lang} mr="सन १९६३ मध्ये वयाच्या १०व्या वर्षी औदुंबराखाली दिव्य प्रकाशदर्शन." en="Divine light vision beneath the Audumbar tree in 1963 at age 10." /></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Heart size={16} className="mt-1 shrink-0 text-[var(--accent-dark)]" />
                    <span><Bi lang={lang} mr="आजीवन ब्रह्मचर्य व अखंड दत्तसेवेची अखंड परंपरा." en="Lifelong celibacy and unbroken daily Datta worship & seva." /></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Users size={16} className="mt-1 shrink-0 text-[var(--accent-dark)]" />
                    <span><Bi lang={lang} mr="दर गुरुवारी व वार्षिक यात्रेत हजारो भाविकांची उपस्थिती." en="Thousands of devotees gather every Thursday and Annual Yatra." /></span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="space-y-5">
              <article className="story-panel rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-7 shadow-[0_14px_50px_rgba(77,24,20,.06)] md:p-10">
                <div className="mb-5 flex items-center justify-between"><span className="rounded-full bg-[var(--surface-accent)] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--accent-dark)]">01 · <Bi lang={lang} mr="विश्वास" en="Faith" /></span><ScrollText size={21} className="text-[var(--accent)]" /></div>
                <h3 className="font-display text-2xl text-[var(--primary-dark)]"><Bi lang={lang} mr="प्रकाशरूपाने झालेले दर्शन" en="A vision in the form of light" /></h3>
                <p className="mt-4 text-[15px] leading-8 text-[var(--muted-text)]"><Bi lang={lang} mr="शिंगवे केशव येथील या पवित्र भूमीत औदुंबर वृक्षाच्या सान्निध्यात स्वयंभू श्री गुरुदेव दत्तांचे प्रकाशरूप दर्शन झाल्याची श्रद्धा आहे. या अनुभूतीने हे स्थान भक्तांसाठी शांतता, सेवा आणि समाधानाचे केंद्र बनले." en="At this sacred place in Shingave Keshav, devotees believe that Swayambhu Shri Gurudev Datta revealed himself as light in the presence of the Audumbar tree. That experience has made the shrine a place of peace, service and spiritual solace." /></p>
              </article>
              <blockquote className="story-quote rounded-3xl bg-[var(--surface-rose)] p-7 text-[#6d351d] md:p-9">
                <Quote size={28} className="mb-4 text-[#b27a25]" />
                <p className="font-display text-2xl leading-relaxed"><Bi lang={lang} mr="जिथे श्रद्धा असते, तिथे दत्तगुरूंची कृपा असते." en="Where there is faith, there is the grace of Dattaguru." /></p>
                <footer className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#9b6b32]">Shri Gurudev Datta · <Bi lang={lang} mr="राम कृष्ण हरी" en="Ram Krishna Hari" /></footer>
              </blockquote>
            </div>
          </div>
          <div className="history-detail-grid mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: <Landmark size={18} />, titleMr: "मंदिराची स्थापना", titleEn: "Temple beginnings", copyMr: "या स्थानाच्या स्थापनेचे अधिकृत वर्ष उपलब्ध माहितीत नमूद केलेले नाही. पुष्टी झालेली माहिती मिळाल्यावरच येथे जोडली जाईल.", copyEn: "The official founding year is not recorded in the information currently available. It will be added only after verification." },
              { icon: <Sparkles size={18} />, titleMr: "स्वयंभू श्री दत्त महाराजांची कथा", titleEn: "The sacred account", copyMr: "परंपरागत कथेनुसार औदुंबर वृक्षाच्या सान्निध्यात श्री गुरुदेव दत्तांचे प्रकाशरूप दर्शन झाल्याची श्रद्धा आहे.", copyEn: "The traditional account connects the shrine with a radiant appearance of Shri Gurudev Datta near the Audumbar tree." },
              { icon: <ScrollText size={18} />, titleMr: "धार्मिक परंपरा", titleEn: "Religious tradition", copyMr: "गुरुवार दर्शन, आरती, पूजा आणि सेवा या भक्तीपरंपरा देवस्थानच्या दैनंदिन अनुभवाचा भाग आहेत.", copyEn: "Thursday darshan, aarti, puja and seva are part of the shrine's devotional practice." },
              { icon: <HandHeart size={18} />, titleMr: "मंदिर विकास व ग्रामस्थांचे योगदान", titleEn: "Development & community support", copyMr: "नवीन मंदिराचा संकल्प भक्तांच्या सहकार्याने पुढे नेला जात आहे. अधिकृत तपशील उपलब्ध झाल्यावर या विभागात वाढवले जातील.", copyEn: "The new temple vision is being supported by devotees. Further verified details will be added here when available." },
            ].map((item) => (
              <article key={item.titleEn} className="history-detail-card rounded-2xl border border-[var(--border)] p-5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--primary-dark)] text-[var(--accent-light)]">{item.icon}</span>
                <h3 className="mt-4 font-display text-lg text-[var(--primary-dark)]"><Bi lang={lang} mr={item.titleMr} en={item.titleEn} /></h3>
                <p className="mt-2 text-xs leading-6 text-[var(--muted-text)]"><Bi lang={lang} mr={item.copyMr} en={item.copyEn} /></p>
              </article>
            ))}
          </div>
        </section>

        <section id="darshan" className="border-y border-[var(--border)] bg-[var(--surface-warm)] px-5 py-14 lg:px-10 lg:py-32">
          <div className="content-container">
            <SectionHeading lang={lang} eyebrow={lang === "mr" ? "भक्तांसाठी माहिती" : "For visitors"} title={lang === "mr" ? "दर्शन, पूजा आणि आरती" : "Darshan, puja & aarti"} copy={lang === "mr" ? "भक्तांनी दर्शनासाठी येण्यापूर्वी वेळा व उपलब्ध सेवांबाबत मंदिराशी संपर्क साधावा." : "Visitors are encouraged to contact the temple in advance about timings and available services."} />
            <div className="grid gap-5 lg:grid-cols-3">
              <div className="rounded-3xl bg-[var(--primary-dark)] p-7 text-[var(--cream-white)] shadow-xl shadow-[var(--primary-dark)]/15 lg:col-span-1">
                <div className="flex items-center justify-between"><span className="rounded-full bg-[var(--accent)]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--accent-light)]">Thursday</span><Sparkles size={21} className="text-[var(--accent)]" /></div>
                <h3 className="mt-8 font-display text-3xl"><Bi lang={lang} mr="गुरुवार विशेष" en="Thursday special" /></h3>
                <p className="mt-3 text-sm leading-7 text-[var(--cream-soft)]/70"><Bi lang={lang} mr="दर गुरुवारी असंख्य भाविक भक्तिभावाने दर्शनासाठी येतात. शांतता, सेवा आणि श्रद्धेचा हा विशेष दिवस." en="Every Thursday, devotees gather for a special day of darshan, prayer and service." /></p>
                <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4"><p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--gold-soft)]"><Bi lang={lang} mr="दर्शनाची वेळ" en="Darshan hours" /></p><p className="mt-2 font-display text-xl text-[var(--cream-strong)]"><Bi lang={lang} mr="सकाळी ५:३० ते रात्री ९:००" en="5:30 AM to 9:00 PM" /></p><p className="mt-1 text-xs text-[var(--cream-soft)]/60"><Bi lang={lang} mr="विशेष कार्यक्रमाच्या दिवशी वेळ बदलू शकते." en="Timings may change on special programme days." /></p></div>
                <a href="tel:9775757375" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[var(--accent-light)] hover:text-white"><Phone size={16} /> 9775757375 <ArrowUpRight size={15} /></a>
              </div>
              <div className="darshan-info-card rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-7 lg:col-span-2 md:p-9">
                <div className="grid gap-8 md:grid-cols-2">
                  <div>
                    <p className="mb-5 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent-dark)]"><Clock3 size={16} /> <Bi lang={lang} mr="दैनंदिन आरती" en="Daily aarti" /></p>
                    <div className="space-y-3">
                      {[
                        {
                          mr: "काकड आरती / मंगला आरती",
                          en: "Kakad Aarti / Mangala Aarti",
                          time: "पहाटे ५:०० · 5:00 AM",
                          descMr: "पहाटे किंवा सकाळी लवकर देवाच्या जागरणासाठी केली जाणारी आरती.",
                          descEn: "Early morning aarti performed to awaken the deity.",
                        },
                        {
                          mr: "पूजा व श्रृंगार आरती",
                          en: "Puja & Shringar Aarti",
                          time: "सकाळी ६:०० · 6:00 AM",
                          descMr: "सकाळच्या अभिषेक-पूजेनंतर आणि अलंकार-वस्त्र परिधान केल्यानंतरची आरती.",
                          descEn: "Aarti after morning abhishek, puja, and adornment.",
                        },
                        {
                          mr: "भोग आरती",
                          en: "Bhog Aarti",
                          time: "दुपारी १२:०० · 12:00 PM",
                          descMr: "नैवेद्य दाखवताना केली जाणारी आरती.",
                          descEn: "Aarti performed while offering midday naivedya.",
                        },
                        {
                          mr: "धूप आरती (धुपारती)",
                          en: "Dhup Aarti",
                          time: "दुपार · Afternoon",
                          descMr: "दुपारच्या सुमारास धूप-उदबत्तीने केली जाणारी आरती.",
                          descEn: "Afternoon aarti offered with incense and dhoop.",
                        },
                        {
                          mr: "संध्या आरती",
                          en: "Sandhya Aarti",
                          time: "संध्याकाळी ७:०० · 7:00 PM",
                          descMr: "संध्याकाळी दिवेलागणीच्या वेळी केली जाणारी आरती.",
                          descEn: "Evening aarti performed at dusk.",
                        },
                        {
                          mr: "शेजारती / शयन आरती",
                          en: "Shejarati / Shayan Aarti",
                          time: "रात्र · Night",
                          descMr: "रात्री देवाला निद्रेसाठी निरोप देतानाची आरती.",
                          descEn: "Night aarti bidding rest to the deity.",
                        },
                      ].map((row) => (
                        <div key={row.en} className="border-b border-dashed border-[var(--border)] pb-3 text-sm">
                          <div className="flex items-center justify-between gap-3">
                            <span className="font-semibold text-[#5d3727]"><Bi lang={lang} mr={row.mr} en={row.en} /></span>
                            <span className="whitespace-nowrap text-xs font-bold text-[var(--accent-dark)]">{row.time}</span>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-[var(--muted-text)]"><Bi lang={lang} mr={row.descMr} en={row.descEn} /></p>
                        </div>
                      ))}
                    </div>
                    <button type="button" onClick={() => setAartiOpen(true)} className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[var(--accent-border)]/50 bg-[var(--surface-accent)] px-4 py-3 text-sm font-bold text-[var(--accent-dark)] transition hover:-translate-y-0.5 hover:bg-[var(--surface-warm-light)]" aria-label="Read Shri Datta aarti">
                      <ScrollText size={16} /><Bi lang={lang} mr="आरती वाचा" en="Read Aarti" />
                    </button>
                  </div>
                  <div>
                    <p className="mb-5 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent-dark)]"><Check size={16} /> <Bi lang={lang} mr="भक्तांसाठी सुविधा" en="Devotee facilities" /></p>
                    <ul className="space-y-4 text-sm text-[var(--muted-text)]">
                      {[{ mr: "निवासाची सोय उपलब्ध", en: "Accommodation available" }, { mr: "भोजन / महाप्रसादाची सोय", en: "Meals / mahaprasad available" }, { mr: "आधी संपर्क केल्यास अधिक सोयीचे", en: "Advance contact recommended" }].map((item) => <li key={item.en} className="flex gap-3"><span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#f4e5c6] text-[var(--accent-dark)]"><Check size={12} /></span><Bi lang={lang} mr={item.mr} en={item.en} /></li>)}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="utsav" className="temple-highlight-section content-container px-5 py-14 lg:px-10 lg:py-32">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
            <div className="temple-highlight-copy order-2 lg:order-1">
              <SectionHeading lang={lang} eyebrow={lang === "mr" ? "सेवा आणि निर्मिती" : "Service & creation"} title={lang === "mr" ? "नवीन मंदिर — भक्तीला नवे घर" : "A new temple for a living tradition"} copy={lang === "mr" ? "देवस्थानच्या नवीन बांधकामाचा हा संकल्प भाविकांच्या सहकार्याने आकार घेत आहे. सेवा, साधना आणि समुदायासाठी अधिक सुंदर जागा उभी करण्याचे हे स्वप्न आहे." : "The new temple construction is taking shape with the support of devotees — a vision for a more beautiful space for service, prayer and community."} />
                <div className="grid gap-3 sm:grid-cols-2">
                <div className="construction-support-card rounded-2xl bg-[var(--surface-soft)] p-5"><WalletCards size={20} className="text-[var(--accent-dark)]" /><p className="mt-4 font-display text-xl text-[var(--primary-dark)]"><Bi lang={lang} mr="सहभाग" en="Participation" /></p><p className="mt-1 text-xs leading-6 text-[var(--muted-text)]"><Bi lang={lang} mr="भक्तांच्या सहकार्याने" en="With devotees' support" /></p></div>
                <div className="construction-support-card rounded-2xl bg-[var(--surface-soft)] p-5"><Heart size={20} className="text-[var(--accent-dark)]" /><p className="mt-4 font-display text-xl text-[var(--primary-dark)]"><Bi lang={lang} mr="सेवा" en="Seva" /></p><p className="mt-1 text-xs leading-6 text-[var(--muted-text)]"><Bi lang={lang} mr="श्रद्धा आणि समर्पण" en="Faith and dedication" /></p></div>
              </div>
              <a href="#donation" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[var(--text-link)] hover:text-[var(--primary-dark)]"><Bi lang={lang} mr="बांधकामासाठी योगदान द्या" en="Support the construction" /><ChevronRight size={17} /></a>
            </div>
            <div className="order-1 lg:order-2">
              <div className="temple-highlight-image relative overflow-hidden rounded-[2rem] border-8 border-[var(--surface-border)] bg-[var(--primary-dark)] shadow-[0_20px_70px_rgba(77,24,20,.18)]">
                <img src={images.construction} alt="नवीन मंदिराचे 3D संकल्पचित्र" loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[var(--primary-deep)] to-transparent px-6 pb-6 pt-20 text-white"><p className="font-display text-2xl"><Bi lang={lang} mr="नवीन बांधकामाचे संकल्पचित्र" en="Vision for the new temple" /></p><p className="mt-1 text-xs text-white/65"><Bi lang={lang} mr="वास्तुविशारद अरविंद वैद्य आणि सहकारी" en="Architect Arvind Vaidya and associates" /></p></div>
              </div>
            </div>
          </div>
        </section>

        <section id="committee" className="committee-section border-y border-[var(--border)] bg-[var(--surface)] px-5 py-14 lg:px-10 lg:py-32">
          <div className="content-container">
            <SectionHeading
              lang={lang}
              eyebrow={lang === "mr" ? "मंदिर व्यवस्थापन व संपर्क" : "Temple management & contact"}
              title={lang === "mr" ? "मंदिर व्यवस्थापन व संपर्क" : "Temple management & contact"}
              copy={lang === "mr" ? "देवस्थानची सेवा, व्यवस्था, उत्सव आणि भाविकांच्या सुविधांबाबत अधिकृत माहिती मिळवण्यासाठी मंदिराशी थेट संपर्क साधावा." : "Please contact the temple directly for verified information about seva, facilities, festivals and visitor support."}
            />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { icon: <Users size={21} />, mr: "दैनंदिन सेवा", en: "Daily seva", copyMr: "दैनंदिन पूजा, आरती आणि देवस्थानच्या व्यवस्थेबाबत अधिकृत माहिती फोनवर मिळवा.", copyEn: "Call for verified information about daily puja, aarti and temple arrangements." },
                { icon: <Heart size={21} />, mr: "भाविक सुविधा", en: "Devotee facilities", copyMr: "निवास, भोजन, स्वच्छता आणि भाविकांच्या सोयींबाबत आधी संपर्क साधा.", copyEn: "Contact the temple in advance about accommodation, meals, cleanliness and visitor facilities." },
                { icon: <WalletCards size={21} />, mr: "देणगी व बांधकाम", en: "Donations & construction", copyMr: "देणगी किंवा बांधकामासाठी कोणतीही माहिती अधिकृत क्रमांकावर पडताळा.", copyEn: "Verify all donation or construction information through the official phone number." },
                { icon: <Utensils size={21} />, mr: "अन्नदानासाठी संपर्क करा", en: "Contact for Annadan", copyMr: "महाप्रसाद व अन्नदान सेवेसाठी अधिकृत ट्रस्ट क्रमांकावर संपर्क साधा.", copyEn: "Contact the official Trust number for Mahaprasad & Annadan seva.", phone: "9775757375" },
              ].map((item) => (
                <article key={item.en} className="rounded-3xl border border-[var(--border)] bg-[var(--surface-warm)] p-7 transition hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(77,24,20,.08)]">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--primary-dark)] text-[var(--accent-light)]">{item.icon}</span>
                  <h3 className="mt-6 font-display text-2xl text-[var(--primary-dark)]"><Bi lang={lang} mr={item.mr} en={item.en} /></h3>
                  <p className="mt-3 text-sm leading-7 text-[var(--muted-text)]"><Bi lang={lang} mr={item.copyMr} en={item.copyEn} /></p>
                  {item.phone ? (
                    <a href={`tel:${item.phone}`} className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--primary-dark)] px-4 py-2 text-sm font-bold text-[var(--cream)] transition hover:bg-[var(--primary)]">
                      <Phone size={15} /> {item.phone}
                    </a>
                  ) : null}
                </article>
              ))}
            </div>
            <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-dashed border-[var(--accent-border)] bg-[var(--surface-warm-light)] p-5 text-sm text-[var(--muted-text)] sm:flex-row sm:items-center sm:justify-between">
              <span><Bi lang={lang} mr="सेवा, सूचना किंवा व्यवस्थापनाबाबत मंदिराशी आधी संपर्क साधावा." en="Please contact the temple in advance for seva, suggestions or management enquiries." /></span>
              <a href="tel:9775757375" className="inline-flex shrink-0 items-center gap-2 font-bold text-[var(--text-link)]"><Phone size={16} /> 9775757375</a>
            </div>
            <div className="committee-contact-panel mt-5 rounded-3xl border border-[var(--border)] bg-[var(--surface-warm)] p-6 md:p-8">
              <div className="grid gap-4 md:grid-cols-[1fr_1.1fr]">
                <div><p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent-dark)]"><ShieldCheck size={16} /><Bi lang={lang} mr="देवस्थान व्यवस्थापन संपर्क" en="Temple management contacts" /></p><p className="mt-3 text-sm leading-7 text-[var(--muted-text)]"><Bi lang={lang} mr="मंदिरातील उपक्रम व भाविकांच्या प्रश्नांसाठी खालील ग्रामस्थ व्यवस्थापन संपर्क दिले आहेत. मुख्य व्यवस्थापक म्हणून आशिष थिगळे सर यांच्याशी प्रथम संपर्क साधावा." en="The following village-based management contacts are provided for temple activities and devotee enquiries. Contact Ashish Thigale Sir first as the main manager." /></p></div>
                <div className="rounded-2xl bg-[var(--surface)] p-5"><p className="text-xs font-bold uppercase tracking-[0.15em] text-[var(--accent-dark)]"><Bi lang={lang} mr="मुख्य व्यवस्थापक" en="Main manager" /></p><a href="tel:9775757375" className="mt-2 inline-flex items-center gap-2 font-display text-xl text-[var(--primary-dark)]"><Phone size={17} /> <Bi lang={lang} mr="अधिकृत ट्रस्ट संपर्क" en="Official Trust Contact" /></a><p className="mt-1 text-sm font-semibold text-[var(--text-link)]">9775757375</p><p className="mt-2 text-xs leading-5 text-[var(--muted-text)]"><Bi lang={lang} mr="सर्वसाधारण मंदिर चौकशीसाठी प्रथम संपर्क." en="First contact for general temple enquiries." /></p></div>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {templeContacts.filter((contact) => !contact.primary).map((contact) => <a key={contact.phone} href={`tel:${contact.phone}`} className="management-contact-card rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 transition hover:-translate-y-0.5"><p className="font-display text-base text-[var(--primary-dark)]"><Bi lang={lang} mr={contact.nameMr} en={contact.nameEn} /></p><p className="mt-2 flex items-center gap-2 text-xs font-bold text-[var(--text-link)]"><Phone size={13} /> {contact.phone}</p></a>)}
              </div>
            </div>
          </div>
        </section>

        <section id="fair" className="fair-section content-container px-5 py-14 lg:px-10 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <SectionHeading
                lang={lang}
                eyebrow={lang === "mr" ? "उत्सव आणि परंपरा" : "Festivals & tradition"}
                title={lang === "mr" ? "देवस्थानची वार्षिक यात्रा" : "Temple annual yatra"}
                copy={lang === "mr" ? "मार्गशीर्ष पौर्णिमेला श्री दत्त जयंतीनिमित्त वार्षिक यात्रा व महाप्रसाद सोहळा भक्तिभावाने साजरा केला जातो." : "The annual Yatra and Mahaprasad celebration is observed with devotion on Shri Datta Jayanti (Margashirsha Purnima)."}
              />
              <div className="fair-date-card rounded-3xl p-7 text-[var(--cream-white)] shadow-xl shadow-[var(--primary-dark)]/15">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <CalendarDays size={24} className="text-[var(--accent)]" />
                  <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${activeYatra.isToday ? "bg-emerald-500 text-white" : "bg-[var(--accent)] text-[var(--primary-dark)]"}`}>
                    {activeYatra.isToday ? (
                      <Bi lang={lang} mr="आज वार्षिक यात्रा आहे!" en="Today is Annual Yatra!" />
                    ) : (
                      <Bi lang={lang} mr={`${toMarathiDigits(activeYatra.daysLeft)} दिवस बाकी`} en={`${activeYatra.daysLeft} Days Left`} />
                    )}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-2xl"><Bi lang={lang} mr={activeYatra.mr} en={activeYatra.en} /></h3>
                <ul className="mt-4 space-y-2 text-sm text-[var(--cream-soft)]/90">
                  {yatraFixedSlots.map((slot) => (
                    <li key={slot.timeEn} className="flex items-start gap-2">
                      <span className="min-w-[6.5rem] font-bold text-[var(--accent-light)]"><Bi lang={lang} mr={slot.timeMr} en={slot.timeEn} /></span>
                      <span><Bi lang={lang} mr={slot.labelMr} en={slot.labelEn} /></span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 rounded-xl border border-white/15 bg-white/5 p-3 text-xs leading-6 text-[var(--cream-soft)]/85">
                  <strong className="text-[var(--accent-light)]"><Bi lang={lang} mr="पार्किंग व वाहनतळ:" en="Parking:" /></strong>{" "}
                  <Bi lang={lang} mr="मंदिर परिसराबाहेरील नियोजित वाहनतळावर वाहने उभी करावीत आणि स्वयंसेवकांच्या सूचनांचे पालन करावे." en="Please park vehicles at the designated parking area outside the temple premises and follow volunteer guidance." />
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  <button type="button" onClick={() => setYatraOpen(true)} className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2.5 text-sm font-bold text-[var(--primary-dark)]">
                    <CalendarDays size={15} /> <Bi lang={lang} mr="संपूर्ण वेळापत्रक" en="Full schedule" />
                  </button>
                  <a href="tel:8766988080" className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/25 px-4 py-2.5 text-sm font-bold text-[var(--cream-white)]">
                    <Phone size={15} /> <Bi lang={lang} mr="यात्रा समन्वयक" en="Yatra coordinator" />
                  </a>
                </div>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { number: "01", titleMr: "गुरुवार विशेष दर्शन", titleEn: "Thursday special darshan", bodyMr: "प्रत्येक गुरुवारी पूजा, आरती, दर्शन आणि धार्मिक सेवांचे आयोजन केले जाते. विशेष आकर्षण: गुरुवारचे विशेष दर्शन आणि भक्तिमय वातावरण.", bodyEn: "Every Thursday includes puja, aarti, darshan and religious services. Highlight: special darshan and a devotional atmosphere.", icon: <Sparkles size={19} /> },
                { number: "02", titleMr: "वार्षिक यात्रा / जत्रा", titleEn: "Annual fair", bodyMr: "मार्गशीर्ष पौर्णिमेला श्री दत्त जयंतीचा वार्षिक उत्सव साजरा केला जातो. महापूजा, अभिषेक, आरती, भजन, कीर्तन, नामस्मरण आणि महाप्रसाद सेवा हे प्रमुख भाग आहेत.", bodyEn: "The annual Shri Datta Jayanti celebration is observed on Margashirsha Purnima. Mahapuja, abhishek, aarti, bhajan, kirtan, namasmaran and mahaprasad are key parts.", icon: <Users size={19} /> },
                { number: "03", titleMr: "विशेष पूजा व अभिषेक", titleEn: "Special puja & abhishek", bodyMr: "श्री दत्त जयंतीच्या दिवशी दिलेल्या कार्यक्रमानुसार पहाटे ४ वाजता महाअभिषेक व आरती, सकाळी १० वाजता कावडीच्या पाण्याने अभिषेक आणि दुपारी १२:३० वाजता महाआरती आयोजित केली जाते.", bodyEn: "As provided for Shri Datta Jayanti, the programme includes a 4:00 AM mahabhishek and aarti, 10:00 AM kawad-water abhishek and 12:30 PM maha aarti.", icon: <Heart size={19} /> },
                { number: "04", titleMr: "महाप्रसाद सेवा", titleEn: "Mahaprasad seva", bodyMr: "प्रत्येक गुरुवार, पौर्णिमा, अमावस्या आणि विविध धार्मिक उत्सवांच्या दिवशी महाप्रसाद सेवेचे आयोजन केले जाते. ही सेवा अन्नदान, समानता आणि सेवाभावाचे प्रतीक आहे.", bodyEn: "Mahaprasad is arranged on Thursdays, full-moon and new-moon days, and during religious festivals. It represents food donation, equality and service.", icon: <Utensils size={19} /> },
              ].map((item) => (
                <article key={item.number} className={`fair-feature-card fair-feature-card-${item.number} rounded-3xl border border-[var(--border)] p-6 transition hover:-translate-y-1`}>
                  <div className="fair-feature-top flex items-center justify-between"><span className="fair-feature-number text-xs font-bold tracking-[0.18em]">{item.number}</span><span className="fair-feature-icon">{item.icon}</span></div>
                  <h3 className="mt-8 font-display text-xl leading-snug text-[var(--primary-dark)]"><Bi lang={lang} mr={item.titleMr} en={item.titleEn} /></h3>
                  <p className="mt-3 text-sm leading-7 text-[var(--muted-text)]"><Bi lang={lang} mr={item.bodyMr} en={item.bodyEn} /></p>
                </article>
              ))}
            </div>
          </div>
          <div className="fair-visit-strip mt-10 rounded-[2rem] border border-[var(--accent-border)]/45 p-5 md:p-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="max-w-md"><p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent-dark)]"><Sparkles size={15} /><Bi lang={lang} mr="भाविकांसाठी थोडक्यात" en="For your visit" /></p><h3 className="mt-2 font-display text-2xl text-[var(--primary-dark)]"><Bi lang={lang} mr="यात्रेपूर्वी ही माहिती लक्षात ठेवा" en="Plan your visit with ease" /></h3></div>
              <div className="grid gap-3 sm:grid-cols-3 md:min-w-[58%]">
                <a href="#darshan" className="fair-visit-item"><Clock3 size={18} /><span><strong><Bi lang={lang} mr="गुरुवार दर्शन" en="Thursday darshan" /></strong><small><Bi lang={lang} mr="विशेष दर्शन व सेवा" en="Special darshan & seva" /></small></span></a>
                <a href="#reach" className="fair-visit-item"><Utensils size={18} /><span><strong><Bi lang={lang} mr="निवास व भोजन" en="Stay & meals" /></strong><small><Bi lang={lang} mr="आधी संपर्क करावा" en="Contact in advance" /></small></span></a>
                <a href="tel:9775757375" className="fair-visit-item"><Phone size={18} /><span><strong><Bi lang={lang} mr="अधिकृत संपर्क" en="Official contact" /></strong><small>9775757375</small></span></a>
              </div>
            </div>
          </div>
          <div className="calendar-panel mx-auto mt-10 max-w-7xl rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_14px_50px_rgba(77,24,20,.06)] md:p-8">
            <div className="flex flex-col justify-between gap-3 border-b border-[var(--border)] pb-5 sm:flex-row sm:items-center">
              <div>
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent-dark)]"><CalendarDays size={16} /> <Bi lang={lang} mr="आगामी कार्यक्रम कॅलेंडर" en="Upcoming events calendar" /></p>
                <h3 className="mt-2 font-display text-2xl text-[var(--primary-dark)]"><Bi lang={lang} mr="गुरुवार दर्शन आणि वार्षिक यात्रा" en="Thursday darshan & annual yatra" /></h3>
              </div>
              <Pill><CalendarDays size={13} /> 2026</Pill>
            </div>
            <button type="button" onClick={() => setThursdaysOpen((open) => !open)} className="mt-6 flex w-full items-center justify-between gap-4 rounded-2xl border border-[var(--accent-border)]/45 bg-[var(--surface-warm-light)] px-5 py-4 text-left transition hover:bg-[var(--surface-rose)]" aria-expanded={thursdaysOpen} aria-controls="upcoming-thursdays-list">
              <span><span className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-dark)]"><Clock3 size={16} /><Bi lang={lang} mr="आगामी गुरुवार" en="Upcoming Thursdays" /></span><span className="mt-1 block text-sm font-semibold text-[var(--primary-dark)]"><Bi lang={lang} mr={`${upcomingThursdays.length} विशेष दर्शनाच्या तारखा`} en={`${upcomingThursdays.length} special darshan dates`} /></span></span>
              <ChevronDown size={19} className={`shrink-0 text-[var(--accent-dark)] transition-transform ${thursdaysOpen ? "rotate-180" : ""}`} />
            </button>
            {thursdaysOpen ? <div id="upcoming-thursdays-list" className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {upcomingThursdays.map((event, index) => <div key={event.date} className={`calendar-event-card calendar-event-card-${index % 3} rounded-2xl border border-[var(--border)] bg-[var(--surface-warm)] p-4 text-[var(--primary-dark)]`}>
                <div className="flex items-center justify-between gap-3"><span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--accent-dark)]"><Bi lang={lang} mr="गुरुवार" en="Thursday" /></span><Clock3 size={15} className="text-[var(--accent-dark)]" /></div>
                <p className="mt-3 font-display text-xl text-[var(--primary-dark)]">{formatEventDate(event.date, lang)}</p>
                <p className="mt-1 text-xs leading-5 text-[var(--muted-text)]"><Bi lang={lang} mr="विशेष दर्शन व सेवा" en="Special darshan & seva" /></p>
                <button onClick={() => addToCalendar(event)} className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[var(--surface)] px-3 py-1.5 text-[11px] font-bold text-[var(--text-link)]"><CalendarPlus size={13} /><Bi lang={lang} mr="कॅलेंडर" en="Calendar" /></button>
              </div>)}
            </div> : null}
            <div className="mt-4 rounded-2xl border border-[var(--accent-border)] bg-[var(--primary-dark)] p-5 text-[var(--cream-strong)] shadow-lg shadow-[var(--primary-dark)]/10">
              <div className="flex items-center justify-between gap-3"><span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--gold-soft)]"><Bi lang={lang} mr="विशेष यात्रा" en="Annual yatra" /></span><Sparkles size={16} className="text-[var(--gold-soft)]" /></div>
              <p className="mt-3 font-display text-xl">{formatEventDate("2026-12-23", lang)}</p>
              <p className="mt-1 text-xs leading-5 text-[var(--cream-muted)]/75"><Bi lang={lang} mr="वार्षिक यात्रा / जत्रा · बुधवार" en="Annual fair · Wednesday" /></p>
              <div className="mt-3 flex flex-wrap gap-2"><button onClick={() => addToCalendar({ date: "2026-12-23", type: "fair" })} className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-3 py-1.5 text-[11px] font-bold text-[var(--primary-dark)]"><CalendarPlus size={13} /><Bi lang={lang} mr="कॅलेंडर" en="Calendar" /></button><button onClick={() => setYatraOpen(true)} className="inline-flex items-center gap-1.5 rounded-full border border-[var(--gold-soft)]/40 px-3 py-1.5 text-[11px] font-bold text-[var(--cream-strong)]"><ArrowUpRight size={13} /><Bi lang={lang} mr="माहिती" en="Details" /></button></div>
            </div>
            <p className="mt-5 text-xs leading-6 text-[var(--muted-text)]"><Bi lang={lang} mr="यात्रेची वेळ, मिरवणूक, महाप्रसाद आणि निवास व्यवस्थेबाबत अंतिम माहिती अधिकृत संपर्कावरून जाहीर केली जाईल." en="Final timings, procession, mahaprasad and accommodation details for the yatra will be shared through the official contact." /></p>
          </div>
        </section>

        <section id="gallery" className="border-y border-[var(--border)] bg-[var(--primary-dark)] px-5 py-14 text-[#fff4d9] lg:px-10 lg:py-32">
          <div className="content-container">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <SectionHeading lang={lang} eyebrow={lang === "mr" ? "देवस्थानाचे क्षण" : "Moments from the shrine"} title={lang === "mr" ? "छायाचित्रातून अनुभव" : "See the sacred moments"} copy={lang === "mr" ? "दर्शन, सेवा आणि भक्तीचे काही निवडक क्षण." : "A few selected moments of darshan, seva and devotion."} />
              <Pill tone="dark"><Sparkles size={13} /><Bi lang={lang} mr="फोटोवर क्लिक करून मोठे पहा" en="Click a photo to enlarge" /></Pill>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {galleryItems.map((item, index) => (
                <button key={item.src} onClick={() => setLightbox(item)} className={`group relative overflow-hidden rounded-3xl border border-[var(--gold-border)]/25 bg-[var(--primary-deep)] text-left ${index === 0 ? "sm:col-span-2 sm:row-span-2" : ""}`} aria-label={item.en}>
                  <img src={item.src} alt={item.mr} loading="lazy" fetchPriority="low" decoding="async" className={`w-full object-cover transition duration-500 group-hover:scale-105 ${index === 0 ? "aspect-square sm:h-full" : "aspect-[4/3]"}`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--primary-deep)]/90 via-transparent to-transparent opacity-80" />
                  <div className="absolute inset-x-0 bottom-0 p-5"><p className="font-display text-lg text-[#fff1c9]"><Bi lang={lang} mr={item.mr} en={item.en} /></p><span className="mt-2 inline-flex items-center gap-1 text-xs text-[var(--gold-muted)]">View <ArrowUpRight size={13} /></span></div>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section id="donation" className="content-container donation-section px-5 py-14 lg:px-10 lg:py-32">
          <div className="donation-layout grid items-start gap-10 lg:grid-cols-[.75fr_1.25fr] lg:gap-14">
            <div className="donation-qr mx-auto w-full max-w-[270px] rounded-[2rem] border-8 border-[var(--surface-border)] bg-white p-3 shadow-[0_18px_60px_rgba(77,24,20,.13)]"><img src={images.qr} alt="देणगीसाठी QR कोड" loading="lazy" fetchPriority="low" decoding="async" className="w-full rounded-2xl" /><p className="px-2 pb-2 pt-3 text-center text-[10px] font-bold uppercase tracking-[0.18em] text-[#9c6a29]"><Bi lang={lang} mr="देणगी QR" en="Donation QR" /></p></div>
            <div className="donation-copy min-w-0">
              <SectionHeading lang={lang} eyebrow={lang === "mr" ? "सेवेत सहभागी व्हा" : "Join the seva"} title={lang === "mr" ? "आपली देणगी, देवस्थानची सेवा" : "Your donation supports the shrine"} copy={lang === "mr" ? "देवस्थानच्या दैनंदिन सेवा, महाप्रसाद आणि नवीन बांधकामासाठी आपले योगदान श्रद्धेने स्वीकारले जाते." : "Your contribution is gratefully received for daily temple services, mahaprasad and the new construction."} />
              <div className="donation-meta-grid grid gap-3 sm:grid-cols-2">
                <div className="donation-meta-card flex min-h-[8.5rem] flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"><div><p className="text-xs font-bold uppercase tracking-[0.15em] text-[var(--accent-dark)]">UPI ID</p><p className="mt-2 break-all font-display text-lg leading-7 text-[var(--primary-dark)]">{officialUpiId}</p></div><button type="button" onClick={copyUpi} className="mt-3 inline-flex w-fit items-center gap-2 rounded-full border border-[var(--accent-border)]/50 px-3 py-2 text-xs font-bold text-[var(--text-link)] transition hover:bg-[var(--surface-accent)]" aria-label="Copy official UPI ID"><Copy size={14} /> {upiCopied ? <Bi lang={lang} mr="कॉपी झाले" en="Copied" /> : <Bi lang={lang} mr="UPI ID कॉपी करा" en="Copy UPI ID" />}</button></div>
                <div className="donation-meta-card flex min-h-[8.5rem] flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"><div><p className="text-xs font-bold uppercase tracking-[0.15em] text-[var(--accent-dark)]"><Bi lang={lang} mr="संपर्क" en="Contact" /></p><a href="tel:9775757375" className="mt-2 inline-flex items-center gap-2 font-display text-lg text-[var(--primary-dark)]">9775757375 <ArrowUpRight size={15} /></a></div><p className="text-xs leading-5 text-[var(--muted-text)]"><Bi lang={lang} mr="देणगीपूर्वी अधिकृत क्रमांकावर तपशील पडताळा." en="Verify donation details through the official number first." /></p></div>
              </div>
              <p className="mt-5 flex gap-2 text-xs leading-6 text-[var(--muted-text)]"><WalletCards size={16} className="mt-1 shrink-0 text-[var(--accent-dark)]" /><Bi lang={lang} mr="देणगी करण्यापूर्वी अधिकृत संपर्कावरून तपशील पडताळून पाहावा." en="Please verify the details through the official contact before making a donation." /></p>
              <div className="donation-safety mt-5 rounded-2xl border border-[var(--accent-border)] bg-[var(--surface-warm-light)] p-5"><p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-[var(--accent-dark)]"><ShieldCheck size={16} /><Bi lang={lang} mr="सुरक्षित देणगी मार्गदर्शक" en="Donation safety guide" /></p><ol className="mt-3 space-y-2 text-sm leading-6 text-[var(--muted-text)]"><li>1. <Bi lang={lang} mr="फक्त दाखवलेल्या अधिकृत UPI ID ची खात्री करा." en="Confirm the official UPI ID shown above." /></li><li>2. <Bi lang={lang} mr="UPI PIN कोणालाही सांगू नका; PIN फक्त तुमच्या बँक अॅपमध्ये टाका." en="Never share your UPI PIN; enter it only in your banking app." /></li><li>3. <Bi lang={lang} mr="पावती किंवा देणगीची नोंद हवी असल्यास ८७६६९८८०८० वर संपर्क करा." en="For a receipt or donation record, contact 9775757375." /></li></ol></div>
              <div className="donation-form-panel mt-5 rounded-3xl border border-[var(--accent-border)]/55 bg-[var(--surface)] p-5 shadow-[0_14px_45px_rgba(77,24,20,.06)] md:p-6">
                <button type="button" onClick={() => setReceiptOpen((open) => !open)} className="donation-receipt-toggle flex w-full items-center justify-between gap-4 text-left" aria-expanded={receiptOpen} aria-controls="donation-receipt-form">
                  <span className="flex min-w-0 items-start gap-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[var(--surface-accent)] text-[var(--accent-dark)]"><WalletCards size={19} /></span><span><span className="block font-display text-2xl text-[var(--primary-dark)]"><Bi lang={lang} mr="देणगी पावतीची विनंती" en="Request a donation receipt" /></span><span className="mt-1 block text-xs leading-5 text-[var(--muted-text)]"><Bi lang={lang} mr="तपशील भरा आणि अधिकृत मंदिर क्रमांकावर WhatsApp विनंती पाठवा." en="Fill in the details and send a WhatsApp request to the official temple contact." /></span></span></span>
                  <ChevronDown size={21} className={`donation-receipt-chevron shrink-0 text-[var(--accent-dark)] ${receiptOpen ? "rotate-180" : ""}`} />
                </button>
                {receiptOpen ? <form id="donation-receipt-form" onSubmit={submitReceiptRequest} className="donation-receipt-content mt-5 grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-2 text-sm font-semibold text-[var(--primary-dark)]"><Bi lang={lang} mr="देणगीदाराचे नाव" en="Donor name" /><input required name="receiptName" autoComplete="name" className="rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 font-normal outline-none focus:border-[var(--accent-dark)]" /></label>
                  <label className="grid gap-2 text-sm font-semibold text-[var(--primary-dark)]"><Bi lang={lang} mr="मोबाईल क्रमांक" en="Mobile number" /><input required name="receiptPhone" type="tel" inputMode="tel" autoComplete="tel" className="rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 font-normal outline-none focus:border-[var(--accent-dark)]" /></label>
                  <label className="grid gap-2 text-sm font-semibold text-[var(--primary-dark)]"><Bi lang={lang} mr="देणगीची रक्कम" en="Donation amount" /><input required name="receiptAmount" type="number" min="1" inputMode="decimal" className="rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 font-normal outline-none focus:border-[var(--accent-dark)]" /></label>
                  <label className="grid gap-2 text-sm font-semibold text-[var(--primary-dark)]"><Bi lang={lang} mr="व्यवहाराची तारीख" en="Payment date" /><input required name="receiptDate" type="date" className="rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 font-normal outline-none focus:border-[var(--accent-dark)]" /></label>
                  <label className="grid gap-2 text-sm font-semibold text-[var(--primary-dark)] sm:col-span-2"><Bi lang={lang} mr="UTR / Transaction ID" en="UTR / transaction ID" /><input required name="receiptUtr" autoComplete="off" placeholder={lang === "mr" ? "पेमेंटनंतर मिळालेला क्रमांक" : "Reference number received after payment"} className="rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 font-normal outline-none focus:border-[var(--accent-dark)]" /></label>
                  <div className="sm:col-span-2"><button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--primary-dark)] px-5 py-3.5 text-sm font-bold text-[var(--cream)] transition hover:bg-[var(--primary)] sm:w-auto"><Send size={16} /><Bi lang={lang} mr="पावती विनंती WhatsApp वर पाठवा" en="Send receipt request on WhatsApp" /></button><p role="status" className="mt-3 flex gap-2 text-xs leading-5 text-[var(--muted-text)]"><ShieldCheck size={15} className="mt-0.5 shrink-0 text-[var(--accent-dark)]" />{receiptRequested ? <Bi lang={lang} mr="विनंती संदेश तयार आहे. रक्कम खात्यात जमा झाली आहे का हे अधिकृत संपर्कावरून तपासले जाईल आणि मंजुरीनंतर या मोबाईल क्रमांकावर पावती पाठवली जाईल." en="Your request message is ready. The credited payment will be verified through the official contact and the receipt sent to this mobile number after approval." /> : <Bi lang={lang} mr="पावती खात्यातील जमा रक्कम तपासल्यानंतरच मंजूर केली जाईल." en="A receipt will be approved only after the credited payment is verified." />}</p></div>
                </form> : null}
              </div>
            </div>
          </div>
        </section>

        <section id="reach" className="border-t border-[var(--border)] bg-[var(--surface-warm)] px-5 py-14 lg:px-10 lg:py-32">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_.8fr]">
            <div>
              <SectionHeading lang={lang} eyebrow={lang === "mr" ? "भेटीचे नियोजन" : "Plan your visit"} title={lang === "mr" ? "कसे पोहोचाल" : "How to reach us"} copy={lang === "mr" ? "शिंगवे केशव, ता. पाथर्डी, जि. अहिल्यानगर येथे आपले स्वागत आहे." : "We welcome you at Shingave Keshav, Pathardi, Ahilyanagar."} />
              <div className="space-y-3">
                <div className="reach-info-card flex gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"><MapPin className="mt-1 shrink-0 text-[var(--accent-dark)]" size={21} /><div><p className="font-bold text-[var(--primary-dark)]"><Bi lang={lang} mr="पत्ता" en="Address" /></p><p className="mt-1 text-sm leading-7 text-[var(--muted-text)]"><Bi lang={lang} mr="शिंगवे केशव (दत्ताचे), ता. पाथर्डी, जि. अहिल्यानगर — ४१४५०१, महाराष्ट्र, भारत" en="Shingave Keshav (Dattache), Tal. Pathardi, Dist. Ahilyanagar — 414501, Maharashtra, India" /></p></div></div>
              <div className="reach-info-card flex gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"><Phone className="mt-1 shrink-0 text-[var(--accent-dark)]" size={21} /><div><p className="font-bold text-[var(--primary-dark)]"><Bi lang={lang} mr="फोन" en="Phone" /></p><a href="tel:9775757375" className="mt-1 inline-block text-sm font-semibold text-[var(--text-link)]">9775757375</a></div></div>
              </div>
              <a href={mapsUrl} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--primary-dark)] px-5 py-3.5 text-sm font-bold text-[var(--cream)] transition hover:-translate-y-0.5 hover:bg-[#6e2219]"><LocateFixed size={17} /><Bi lang={lang} mr="Google Maps वर उघडा" en="Open Google Maps" /><ExternalLink size={14} /></a>
            </div>
            <div className="rounded-[2rem] bg-[var(--primary-dark)] p-7 text-[var(--cream)] shadow-xl shadow-[var(--primary-dark)]/10 md:p-9">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent)]/15 text-[var(--accent)]"><Utensils size={23} /></div>
              <h3 className="mt-7 font-display text-3xl"><Bi lang={lang} mr="निवास व भोजन" en="Stay & food" /></h3>
              <p className="mt-3 text-sm leading-7 text-[var(--cream-soft)]/70"><Bi lang={lang} mr="मंदिर परिसरात भाविकांसाठी मुक्काम व भोजनाची सोय उपलब्ध आहे. कृपया आधी संपर्क करावा." en="Accommodation and food are available for devotees within the temple premises. Please contact us in advance." /></p>
              <div className="mt-7 space-y-3 border-t border-white/10 pt-6 text-sm"><div className="flex items-center justify-between"><span className="text-[var(--cream-soft)]/55"><Bi lang={lang} mr="निवास सोय" en="Accommodation" /></span><span className="font-semibold text-[var(--accent)]"><Bi lang={lang} mr="उपलब्ध" en="Available" /></span></div><div className="flex items-center justify-between"><span className="text-[var(--cream-soft)]/55"><Bi lang={lang} mr="जेवणाची सोय" en="Meals" /></span><span className="font-semibold text-[var(--accent)]"><Bi lang={lang} mr="उपलब्ध" en="Available" /></span></div><div className="flex items-center justify-between"><span className="text-[var(--cream-soft)]/55"><Bi lang={lang} mr="पार्किंग" en="Parking" /></span><span className="font-semibold text-[var(--accent)]"><Bi lang={lang} mr="उपलब्ध" en="Available" /></span></div><div className="flex items-center justify-between"><span className="text-[var(--cream-soft)]/55"><Bi lang={lang} mr="पिण्याचे पाणी" en="Drinking water" /></span><span className="font-semibold text-[var(--accent)]"><Bi lang={lang} mr="उपलब्ध" en="Available" /></span></div><div className="flex items-center justify-between"><span className="text-[var(--cream-soft)]/55"><Bi lang={lang} mr="स्वच्छतागृह" en="Washroom" /></span><span className="font-semibold text-[var(--accent)]"><Bi lang={lang} mr="उपलब्ध" en="Available" /></span></div><div className="flex items-center justify-between"><span className="text-[var(--cream-soft)]/55"><Bi lang={lang} mr="आधी संपर्क" en="Advance contact" /></span><a href="tel:9775757375" className="font-semibold text-[var(--accent)]">9775757375</a></div></div>
            </div>
          </div>
        </section>

        <section id="enquiry" className="content-container px-5 py-12 lg:px-10 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
            <SectionHeading lang={lang} eyebrow={lang === "mr" ? "सेवा व संपर्क" : "Seva & contact"} title={lang === "mr" ? "आपली विनंती पाठवा" : "Send an enquiry"} copy={lang === "mr" ? "निवास, भोजन, पूजा, सेवा सहभाग किंवा मंदिर व्यवस्थापनाशी संपर्कासाठी माहिती पाठवा." : "Request accommodation, meals, puja booking, seva participation or temple management contact."} />
            <form onSubmit={submitEnquiry} className="enquiry-form rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_14px_50px_rgba(77,24,20,.06)] md:p-8">
              <div className="grid gap-4 sm:grid-cols-2"><label className="grid gap-2 text-sm font-semibold text-[var(--primary-dark)]"><Bi lang={lang} mr="नाव" en="Name" /><input required name="name" className="rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 font-normal outline-none focus:border-[var(--accent-dark)]" /></label><label className="grid gap-2 text-sm font-semibold text-[var(--primary-dark)]"><Bi lang={lang} mr="फोन" en="Phone" /><input required name="phone" type="tel" inputMode="tel" className="rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 font-normal outline-none focus:border-[var(--accent-dark)]" /></label></div>
              <label className="mt-4 grid gap-2 text-sm font-semibold text-[var(--primary-dark)]"><Bi lang={lang} mr="कशासाठी संपर्क?" en="What do you need?" /><select required name="service" defaultValue="" className="rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 font-normal outline-none focus:border-[var(--accent-dark)]"><option value="" disabled><Bi lang={lang} mr="सेवा निवडा" en="Choose a service" /></option><option value="accommodation"><Bi lang={lang} mr="निवास व भोजन" en="Accommodation & meals" /></option><option value="puja"><Bi lang={lang} mr="पूजा / अभिषेक" en="Puja / abhishek" /></option><option value="seva"><Bi lang={lang} mr="सेवा सहभाग" en="Seva participation" /></option><option value="management"><Bi lang={lang} mr="मंदिर व्यवस्थापनाशी संपर्क" en="Temple management contact" /></option></select></label>
              <label className="mt-4 grid gap-2 text-sm font-semibold text-[var(--primary-dark)]"><Bi lang={lang} mr="संदेश" en="Message" /><textarea required name="message" rows={4} className="resize-y rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 font-normal outline-none focus:border-[var(--accent-dark)]" /></label>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center"><button type="submit" className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--primary-dark)] px-5 py-3.5 text-sm font-bold text-[var(--cream)] transition hover:bg-[var(--primary)]"><Send size={16} /><Bi lang={lang} mr="विनंती पाठवा" en="Send enquiry" /></button><p role="status" className="text-xs leading-5 text-[var(--muted-text)]">{enquirySent ? <Bi lang={lang} mr="तुमचा संदेश तयार आहे; WhatsApp किंवा फोनवर पाठवता येईल." en="Your message is ready; you can send it via WhatsApp or phone." /> : <Bi lang={lang} mr="तुमचा फोन क्रमांक फक्त मंदिराशी संपर्कासाठी वापरला जाईल." en="Your phone number is used only for temple contact." />}</p></div>
            </form>
          </div>
        </section>

        <section id="community" className="community-section overflow-hidden border-y border-[var(--border)] bg-[var(--surface-warm)] px-4 py-12 sm:px-5 lg:px-10 lg:py-16">
          <div className="content-container">
            <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
              <div className="min-w-0">
                <SectionHeading lang={lang} eyebrow={lang === "mr" ? "गावाच्या आठवणी" : "Memories of the village"} title={lang === "mr" ? "आपल्या आठवणी" : "Our memories"} copy={lang === "mr" ? "मंदिर, यात्रा, आरती आणि गावच्या परंपरांशी जोडलेल्या जुन्या आठवणी भावी पिढ्यांसाठी जतन करूया." : "Help preserve memories of the temple, festivals, aarti and village traditions for future generations."} />
                <div className="community-promise rounded-3xl border border-[var(--accent-border)]/45 p-6 md:p-7">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--primary-dark)] text-[var(--accent-light)]"><ImagePlus size={22} /></div>
                  <h3 className="mt-5 font-display text-2xl text-[var(--primary-dark)]"><Bi lang={lang} mr="छायाचित्रे आणि कथा जतन करूया" en="Preserve photographs and stories" /></h3>
                  <p className="mt-3 text-sm leading-7 text-[var(--muted-text)]"><Bi lang={lang} mr="जुने मंदिर फोटो, यात्रा-उत्सवातील क्षण, पारंपरिक सोहळे किंवा देवस्थानाशी जोडलेली आठवण शेअर करा. प्रकाशनापूर्वी प्रत्येक योगदानाची स्वतंत्र पडताळणी आवश्यक असेल." en="Share an old temple photograph, a festival moment, a traditional celebration or a memory connected with the shrine. Every contribution must be reviewed separately before publication." /></p>
                  <div className="mt-5 flex items-start gap-2 rounded-2xl bg-[var(--surface)] p-4 text-xs leading-6 text-[var(--muted-text)]"><ShieldCheck size={16} className="mt-0.5 shrink-0 text-[var(--accent-dark)]" /><span><Bi lang={lang} mr="तुमची माहिती किंवा छायाचित्र आपोआप प्रकाशित केले जाणार नाही." en="Your information or photograph will never be published automatically." /></span></div>
                </div>
              </div>
              <form onSubmit={submitCommunityContribution} className="community-form min-w-0 w-full rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[0_14px_50px_rgba(77,24,20,.06)] sm:p-6 md:p-8">
                <div className="mb-6 flex items-center gap-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--primary-dark)] text-[var(--accent-light)]"><HandHeart size={19} /></span><div className="min-w-0"><p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-dark)]"><Bi lang={lang} mr="योगदानाचा नमुना" en="Contribution form" /></p><h3 className="font-display text-2xl text-[var(--primary-dark)]"><Bi lang={lang} mr="ग्रामस्थांचा सहभाग" en="Community participation" /></h3></div></div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="grid min-w-0 gap-2 text-sm font-semibold text-[var(--primary-dark)]"><Bi lang={lang} mr="नाव (ऐच्छिक)" en="Name (optional)" /><input name="communityName" className="w-full min-w-0 rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 font-normal outline-none focus:border-[var(--accent-dark)]" /></label>
                  <label className="grid min-w-0 gap-2 text-sm font-semibold text-[var(--primary-dark)]"><Bi lang={lang} mr="गाव / शहर" en="Village / city" /><input required name="communityPlace" className="w-full min-w-0 rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 font-normal outline-none focus:border-[var(--accent-dark)]" /></label>
                </div>
                <label className="mt-4 grid min-w-0 gap-2 text-sm font-semibold text-[var(--primary-dark)]"><Bi lang={lang} mr="छायाचित्र (ऐच्छिक)" en="Photograph (optional)" /><input name="communityPhoto" type="file" accept="image/*" className="w-full min-w-0 rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm font-normal file:mr-3 file:rounded-full file:border-0 file:bg-[var(--surface-accent)] file:px-3 file:py-2 file:font-semibold file:text-[var(--primary-dark)]" /></label>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="grid min-w-0 gap-2 text-sm font-semibold text-[var(--primary-dark)]"><Bi lang={lang} mr="अंदाजे वर्ष (ऐच्छिक)" en="Approximate year (optional)" /><input name="communityYear" inputMode="numeric" placeholder="उदा. १९८५" className="w-full min-w-0 rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 font-normal outline-none focus:border-[var(--accent-dark)]" /></label>
                  <label className="grid min-w-0 gap-2 text-sm font-semibold text-[var(--primary-dark)]"><Bi lang={lang} mr="संपर्क (ऐच्छिक)" en="Contact (optional)" /><input name="communityContact" type="tel" inputMode="tel" className="w-full min-w-0 rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 font-normal outline-none focus:border-[var(--accent-dark)]" /></label>
                </div>
                <label className="mt-4 grid min-w-0 gap-2 text-sm font-semibold text-[var(--primary-dark)]"><Bi lang={lang} mr="आठवण / कथा" en="Memory / story" /><textarea required name="communityStory" rows={5} className="w-full min-w-0 resize-y rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 font-normal outline-none focus:border-[var(--accent-dark)]" /></label>
                <label className="mt-4 flex items-start gap-3 text-xs leading-6 text-[var(--muted-text)]"><input required name="communityConsent" type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-[var(--primary-dark)]" /><span><Bi lang={lang} mr="पडताळणीनंतर माझे योगदान प्रकाशित करण्यासाठी विचारात घेतले जाऊ शकते, यास मी संमती देतो / देते." en="I consent to my contribution being considered for publication after review." /></span></label>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center"><button type="submit" className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--primary-dark)] px-5 py-3.5 text-sm font-bold text-[var(--cream)] transition hover:bg-[var(--primary)]"><Send size={16} /><Bi lang={lang} mr="योगदान तयार करा" en="Prepare contribution" /></button><p role="status" className="text-xs leading-5 text-[var(--muted-text)]">{communityNotice ? <Bi lang={lang} mr="ही प्रात्यक्षिक आवृत्ती आहे; योगदान सार्वजनिक झालेले नाही. सुरक्षित व्यवस्थापन प्रणाली जोडल्यानंतरच ते pending review मध्ये पाठवता येईल." en="This is a preview form; nothing was published. A secure management system is required before contributions can enter pending review." /> : <Bi lang={lang} mr="सर्व योगदान प्रकाशनापूर्वी तपासले जाईल." en="All contributions must be reviewed before publication." />}</p></div>
              </form>
            </div>
          </div>
        </section>

        <section id="social" className="social-hub-section overflow-hidden border-y border-[var(--gold-border)]/20 bg-[var(--primary-deep)] px-5 py-12 text-[var(--cream)] lg:px-10 lg:py-28">
          <div className="content-container">
            <div className="social-hub-heading flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <SectionHeading lang={lang} eyebrow={lang === "mr" ? "देवस्थानाशी जोडलेले राहा" : "Stay connected with the shrine"} title={lang === "mr" ? "भक्तीचे क्षण, तुमच्या स्क्रीनवर" : "Devotion, wherever you are"} copy={lang === "mr" ? "दर्शन, यात्रा, आरती आणि देवस्थानच्या ताज्या बातम्यांसाठी आमच्या अधिकृत सोशल माध्यमांशी जोडलेले राहा." : "Stay connected with the temple's official social channels for darshan, yatra, aarti and the latest updates."} />
              <div className="social-mantra hidden rounded-full border border-[var(--gold-border)]/30 bg-white/5 px-5 py-3 text-sm text-[var(--gold-muted)] lg:block"><Sparkles size={15} className="mr-2 inline" /> <Bi lang={lang} mr="राम कृष्ण हरी" en="Ram Krishna Hari" /></div>
            </div>

            <div className="social-platform-grid grid gap-4 lg:grid-cols-3">
              <article className="social-platform-card social-instagram-card group">
                <div className="social-card-top"><span className="social-icon-badge instagram-icon"><Instagram size={22} /></span><span className="social-card-kicker"><Bi lang={lang} mr="छायाचित्रे" en="Photos" /></span></div>
                <h3 className="mt-6 font-display text-2xl text-[var(--cream)]"><Bi lang={lang} mr="Instagram वर दर्शन" en="Darshan on Instagram" /></h3>
                <p className="mt-2 text-sm leading-7 text-[var(--cream-soft)]/65"><Bi lang={lang} mr="देवस्थानातील सुंदर क्षण, फुलांची सजावट आणि भक्तीमय छायाचित्रे." en="Sacred moments, flower decorations and devotional photographs from the shrine." /></p>
                <div className="social-mini-gallery mt-6 grid grid-cols-3 gap-2">{[images.shrine, images.shrineClose, images.sanctum].map((src) => <img key={src} src={src} alt="" loading="lazy" fetchPriority="low" decoding="async" className="aspect-square w-full rounded-xl object-cover" />)}</div>
                <a href={officialInstagramUrl} target="_blank" rel="noreferrer" className="social-coming-soon mt-6 inline-flex items-center gap-2"><Instagram size={15} /><Bi lang={lang} mr="अधिकृत Instagram उघडा" en="Open official Instagram" /><ExternalLink size={13} /></a>
              </article>

              <article className="social-platform-card social-whatsapp-card group">
                <div className="social-card-top"><span className="social-icon-badge whatsapp-icon"><MessageCircle size={22} /></span><span className="social-card-kicker"><Bi lang={lang} mr="ताज्या सूचना" en="Updates" /></span></div>
                <h3 className="mt-6 font-display text-2xl text-[var(--cream)]"><Bi lang={lang} mr="WhatsApp Channel" en="WhatsApp Channel" /></h3>
                <p className="mt-2 text-sm leading-7 text-[var(--cream-soft)]/65"><Bi lang={lang} mr="गुरुवार दर्शन, यात्रा, पूजा आणि महाप्रसादाच्या सूचना थेट मिळवा." en="Receive Thursday darshan, yatra, puja and mahaprasad updates directly." /></p>
                <div className="whatsapp-notice-card mt-6"><Bell size={18} /><div><p className="font-semibold text-[var(--cream)]"><Bi lang={lang} mr="सूचना आधी, सेवा सोपी" en="Updates before your visit" /></p><p className="mt-1 text-xs leading-5 text-[var(--cream-soft)]/60"><Bi lang={lang} mr="गुरुवार दर्शन, यात्रा आणि महाप्रसादाच्या सूचना WhatsApp वर मिळवा." en="Receive Thursday darshan, yatra and mahaprasad updates on WhatsApp." /></p></div></div>
                <a href={officialWhatsappGroupUrl} target="_blank" rel="noreferrer" className="social-coming-soon mt-6 inline-flex items-center gap-2"><MessageCircle size={15} /><Bi lang={lang} mr="अधिकृत WhatsApp ग्रुप उघडा" en="Open official WhatsApp group" /><ExternalLink size={13} /></a>
              </article>

              <article className="social-platform-card social-youtube-card group">
                <div className="social-card-top"><span className="social-icon-badge youtube-icon"><Youtube size={22} /></span><span className="social-card-kicker"><Bi lang={lang} mr="व्हिडिओ" en="Video" /></span></div>
                <h3 className="mt-6 font-display text-2xl text-[var(--cream)]"><Bi lang={lang} mr="YouTube वर भक्ती" en="Devotion on YouTube" /></h3>
                <p className="mt-2 text-sm leading-7 text-[var(--cream-soft)]/65"><Bi lang={lang} mr="आरती, यात्रा, मंदिर दर्शन आणि वच्छला आक्कांची कथा ऐका." en="Watch aarti, yatra, temple darshan and Vachhala Akka's story." /></p>
                <div className="youtube-preview mt-6"><img src={images.sanctum} alt="" loading="lazy" fetchPriority="low" decoding="async" /><span className="youtube-play"><Youtube size={20} fill="currentColor" /></span><span className="youtube-caption"><Bi lang={lang} mr="भक्तीमय दर्शन" en="Devotional darshan" /></span></div>
                <a href={officialYoutubeUrl} target="_blank" rel="noreferrer" className="social-coming-soon mt-6 inline-flex items-center gap-2"><Youtube size={15} /><Bi lang={lang} mr="अधिकृत YouTube चॅनेल उघडा" en="Open official YouTube channel" /><ExternalLink size={13} /></a>
              </article>
            </div>

            <div className="social-follow-strip mt-5 flex flex-col gap-4 rounded-3xl border border-[var(--gold-border)]/25 bg-[linear-gradient(105deg,rgba(215,168,76,.16),rgba(255,255,255,.04))] p-5 sm:flex-row sm:items-center sm:justify-between md:p-6">
              <div className="flex items-start gap-3"><span className="social-strip-symbol">ॐ</span><div><p className="font-display text-xl text-[var(--cream)]"><Bi lang={lang} mr="एकच ठिकाण, भक्तीचे सर्व क्षण" en="One place for every devotional moment" /></p><p className="mt-1 text-xs leading-5 text-[var(--cream-soft)]/60"><Bi lang={lang} mr="Instagram, YouTube आणि अधिकृत WhatsApp ग्रुपशी जोडलेले राहा." en="Stay connected with Instagram, YouTube and the official WhatsApp group." /></p></div></div>
              <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[var(--accent)]/40 px-4 py-2.5 text-xs font-bold text-[var(--accent-light)]"><ShieldCheck size={15} /><Bi lang={lang} mr="Instagram · YouTube · WhatsApp जोडले" en="Instagram · YouTube · WhatsApp connected" /></span>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[var(--primary-deep)] px-5 py-14 text-[var(--cream-soft)] lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.2fr_.8fr_.8fr]">
          <div><div className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--accent)]/40 font-display text-xl text-[var(--accent)]">ॐ</span><span className="font-display text-2xl text-[var(--cream-gold)]"><Bi lang={lang} mr="श्री गुरुदेव दत्त" en="Shri Gurudev Datta" /></span></div><p className="mt-5 max-w-sm text-sm leading-7 text-[var(--cream-soft)]/60"><Bi lang={lang} mr="स्वयंभू श्री गुरुदेव दत्त देवस्थान, शिंगवे केशव — श्रद्धा, सेवा आणि समाधानाचे स्थान." en="Swayambhu Shri Gurudev Datta Devasthan, Shingave Keshav — a place of faith, service and serenity." /></p></div>
          <div><p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent)]"><Bi lang={lang} mr="जलद दुवे" en="Quick links" /></p><div className="mt-4 grid gap-2 text-sm text-[var(--cream-soft)]/65">{navItems.slice(0, 4).map((item) => <a key={item.id} href={`#${item.id}`} className="transition hover:text-white"><Bi lang={lang} mr={item.mr} en={item.en} /></a>)}</div></div>
          <div><p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent)]"><Bi lang={lang} mr="संपर्क" en="Contact" /></p><div className="mt-4 space-y-3 text-sm text-[var(--cream-soft)]/65"><a href="tel:9775757375" className="flex items-center gap-2 hover:text-white"><Phone size={15} /> 9775757375</a><a href="https://wa.me/919775757375" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-white"><MessageCircle size={15} /> WhatsApp</a><button onClick={shareWebsite} className="flex items-center gap-2 hover:text-white"><Share2 size={15} /> {copied ? <Bi lang={lang} mr="लिंक कॉपी झाली" en="Link copied" /> : <Bi lang={lang} mr="वेबसाईट शेअर करा" en="Share website" />}</button></div></div>
        </div>
        <div className="mx-auto mt-10 max-w-7xl rounded-2xl border border-white/10 bg-white/[.04] p-4 text-xs leading-6 text-[var(--cream-soft)]/55"><p className="flex items-start gap-2"><ShieldCheck size={15} className="mt-1 shrink-0 text-[var(--accent)]" /><span><Bi lang={lang} mr="महत्त्वाची सूचना: कार्यक्रम, वेळा आणि देणगीची माहिती बदलू शकते. अंतिम माहितीसाठी अधिकृत फोनवर पडताळणी करा. बाह्य Call, WhatsApp, Maps, UPI आणि Social links त्यांच्या स्वतःच्या धोरणांनुसार चालतात." en="Important: programme timings and donation details may change. Verify final information through the official phone number. External Call, WhatsApp, Maps, UPI and social links follow their own policies." /></span></p></div>
        <div className="mx-auto mt-6 flex max-w-7xl flex-col gap-3 border-t border-white/10 pt-6 text-xs text-[var(--cream-soft)]/40 sm:flex-row sm:items-center sm:justify-between"><span>© {new Date().getFullYear()} <Bi lang={lang} mr="श्री गुरुदेव दत्त देवस्थान" en="Shri Gurudev Datta Devasthan" /></span><span className="font-display text-base text-[var(--accent)]">ॐ · <Bi lang={lang} mr="राम कृष्ण हरी" en="Ram Krishna Hari" /></span></div>
        <div className="mx-auto mt-10 max-w-7xl rounded-2xl border border-white/15 bg-white/5 p-5 text-[13px] leading-relaxed text-[#f5dfb3]/85">
          <p className="font-bold uppercase tracking-[0.16em] text-[var(--accent-light)]">
            <Bi lang={lang} mr="माहिती व गोपनीयता सूचना (अस्वीकरण)" en="Information & Privacy Disclaimer" />
          </p>
          <p className="mt-2">
            <strong className="text-white"><Bi lang={lang} mr="माहितीची अचूकता:" en="Information Accuracy:" /></strong>{" "}
            <Bi
              lang={lang}
              mr="कार्यक्रमाच्या वेळा, पालखी/मिरवणूक मार्ग, महाप्रसाद वेळा, पार्किंग व्यवस्था आणि ताज्या सूचना भाविकांच्या मार्गदर्शनासाठी दिल्या आहेत. स्थानिक परिस्थिती किंवा गर्दी व्यवस्थापनानुसार त्यामध्ये बदल होऊ शकतात; कृपया तातडीच्या तपशीलासाठी देवस्थान कार्यालयाशी खात्री करावी."
              en="Event timings, procession/palkhi flow, Mahaprasad hours, parking arrangements, and live notice updates are shared for devotee guidance and may be adjusted due to local conditions or crowd management; please verify urgent day-of details with the Trust office."
            />
          </p>
          <p className="mt-2">
            <strong className="text-white"><Bi lang={lang} mr="गोपनीयता व नोंदणी:" en="Privacy & Submissions:" /></strong>{" "}
            <Bi
              lang={lang}
              mr="चौकशी, समुदाय किंवा संपर्क फॉर्मद्वारे (किंवा सूचना फलकावर) पाठवलेली माहिती केवळ मंदिर समन्वय व संवादासाठी वापरली जाते. कृपया फॉर्ममध्ये संवेदनशील वैयक्तिक आर्थिक किंवा ओळखविषयक माहिती भरू नये."
              en="Details submitted through enquiry, community, or contact actions (or published via the Notice Board) are used solely for temple coordination and communication—avoid entering sensitive personal financial/identity data in standard form fields, and do not hardcode secret credentials in client-side code."
            />
          </p>
        </div>
      </footer>

      <nav className="mobile-bottom-nav" aria-label="Mobile quick navigation">
        <a href="#top"><Sparkles size={18} /><span><Bi lang={lang} mr="मुख्य" en="Home" /></span></a>
        <a href="#darshan"><Clock3 size={18} /><span><Bi lang={lang} mr="दर्शन" en="Darshan" /></span></a>
        <a href="#fair"><CalendarDays size={18} /><span><Bi lang={lang} mr="यात्रा" en="Fair" /></span></a>
        <a href="#donation"><WalletCards size={18} /><span><Bi lang={lang} mr="देणगी" en="Donate" /></span></a>
        <a href="#reach"><MapPin size={18} /><span><Bi lang={lang} mr="मार्ग" en="Reach" /></span></a>
      </nav>

      <div className="mobile-contact-bar" aria-label="Mobile contact actions">
        <a href="tel:9775757375"><Phone size={16} /><span><Bi lang={lang} mr="कॉल" en="Call" /></span></a>
        <a href="https://wa.me/919775757375" target="_blank" rel="noreferrer"><MessageCircle size={16} /><span>WhatsApp</span></a>
        <a href={mapsUrl} target="_blank" rel="noreferrer"><MapPin size={16} /><span><Bi lang={lang} mr="Maps" en="Maps" /></span></a>
      </div>

      <a href="https://wa.me/919775757375" target="_blank" rel="noreferrer" className="floating-whatsapp fixed bottom-5 right-5 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-xl shadow-[#0c3e1f]/20 transition hover:-translate-y-1 hover:bg-[#1fbc5a]" aria-label="WhatsApp">
        <MessageCircle size={26} />
      </a>
      {showTop ? <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="fixed bottom-24 right-5 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[#7d271c] shadow-lg" aria-label="Back to top"><ArrowUp size={18} /></button> : null}

      {yatraScheduleOpen ? <YatraScheduleModal lang={lang} onClose={() => setYatraScheduleOpen(false)} /> : null}
      {committeeOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--overlay)]/80 p-3 backdrop-blur-md sm:p-5" role="dialog" aria-modal="true" aria-label="Committee Details" onClick={() => setCommitteeOpen(false)}>
          <div className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-[1.75rem] border border-[var(--accent-border)]/45 bg-[var(--surface)] p-5 text-[var(--primary-dark)] shadow-2xl sm:p-8" onClick={(event) => event.stopPropagation()}>
            <button type="button" onClick={() => setCommitteeOpen(false)} className="absolute right-4 top-4 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] p-2" aria-label="Close committee details">
              <X size={20} />
            </button>
            <p className="pr-12 text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent-dark)]">
              <Bi lang={lang} mr="श्री सीताराम श्रीधर गाडेकर ट्रस्ट / मंडळ" en="Shri Sitaram Shridhar Gadekar Trust / Mandal" />
            </p>
            <h2 className="mt-2 pr-12 font-display text-3xl text-[var(--primary-dark)]">
              <Bi lang={lang} mr="कार्यकारी माहिती" en="Committee Details" />
            </h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {committeeMembers.map((member) => (
                <div key={member.sr} className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-warm-light)] p-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--primary-dark)] text-xs font-bold text-[var(--accent-light)]">
                        {member.sr}
                      </span>
                      <span className="rounded-full bg-[var(--surface-accent)] px-2.5 py-0.5 text-[12px] font-bold text-[var(--accent-dark)]">
                        <Bi lang={lang} mr={member.roleMr} en={member.roleEn} />
                      </span>
                    </div>
                    <p className="mt-2 font-display text-base leading-snug text-[var(--primary-dark)]">
                      <Bi lang={lang} mr={member.nameMr} en={member.nameEn} />
                    </p>
                  </div>
                  <a href={`tel:${member.phone}`} className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full bg-[var(--primary-dark)] px-3.5 py-2 text-[13px] font-bold text-[var(--cream)] transition hover:bg-[var(--primary)]">
                    <Phone size={14} />
                    <span>{member.displayPhone}</span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}
      {announcementOpen ? <div className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--overlay)]/80 p-4 backdrop-blur-md" role="dialog" aria-modal="true" aria-label="Edit Notice" onClick={() => setAnnouncementOpen(false)}>
        <form onSubmit={publishNotice} className="announcement-editor relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-[2rem] border border-[var(--accent-border)]/45 bg-[var(--surface)] p-6 text-[var(--primary-dark)] shadow-2xl md:p-9" onClick={(event) => event.stopPropagation()}>
          <button type="button" onClick={() => setAnnouncementOpen(false)} className="absolute right-4 top-4 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[var(--border)] p-2" aria-label="Close announcement editor"><X size={20} /></button>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent-dark)]"><Bi lang={lang} mr="सूचना फलक व्यवस्थापन" en="Notice Board Management" /></p>
          <h2 className="mt-2 pr-12 font-display text-3xl"><Bi lang={lang} mr="सूचना संपादित करा" en="Edit Notice" /></h2>
          <div className="mt-5 grid gap-4">
            <label className="grid gap-2 text-sm font-semibold">
              <Bi lang={lang} mr="प्रशासक गुप्त कोड (Admin Secret Code)" en="Admin Secret Code" />
              <input required autoFocus type="password" autoComplete="off" value={announcementCode} onChange={(event) => { setAnnouncementCode(event.target.value); setNoticeError(""); }} className="min-h-[44px] rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-[16px] font-normal outline-none focus:border-[var(--accent-dark)]" />
            </label>
            <label className="grid gap-2 text-sm font-semibold">
              <Bi lang={lang} mr="मराठी सूचना (Marathi Notice)" en="Marathi Notice" />
              <textarea required rows={3} value={announcementDraft.bodyMr} onChange={(event) => setAnnouncementDraft((value) => ({ ...value, bodyMr: event.target.value }))} className="rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-[16px] font-normal outline-none focus:border-[var(--accent-dark)]" />
            </label>
            <label className="grid gap-2 text-sm font-semibold">
              <Bi lang={lang} mr="इंग्रजी सूचना (English Notice)" en="English Notice" />
              <textarea required rows={3} value={announcementDraft.bodyEn} onChange={(event) => setAnnouncementDraft((value) => ({ ...value, bodyEn: event.target.value }))} className="rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-[16px] font-normal outline-none focus:border-[var(--accent-dark)]" />
            </label>
            {noticeError ? <p className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{noticeError}</p> : null}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="submit" disabled={noticeSaving} className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--primary-dark)] px-6 py-3 text-sm font-bold text-[var(--cream)] disabled:opacity-60">
              <Pencil size={16} />
              <Bi lang={lang} mr={noticeSaving ? "प्रकाशित होत आहे..." : "प्रकाशित करा"} en={noticeSaving ? "Publishing..." : "Publish"} />
            </button>
            <button type="button" onClick={() => setAnnouncementOpen(false)} className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border)] px-5 py-3 text-sm font-bold text-[var(--primary-dark)]">
              <Bi lang={lang} mr="रद्द करा" en="Cancel" />
            </button>
          </div>
        </form>
      </div> : null}
      {aartiOpen ? <div className="aarti-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[var(--overlay)]/85 p-3 backdrop-blur-md sm:p-5" role="dialog" aria-modal="true" aria-label="Shri Datta aarti" onClick={() => setAartiOpen(false)}>
        <div className="aarti-modal relative max-h-[94vh] w-full max-w-3xl overflow-y-auto rounded-[1.75rem] bg-[var(--surface)] p-5 text-[var(--primary-dark)] shadow-2xl sm:p-8" onClick={(event) => event.stopPropagation()}>
          <button type="button" onClick={() => setAartiOpen(false)} className="absolute right-4 top-4 rounded-full border border-[var(--border)] bg-[var(--surface)] p-2" aria-label="Close aarti"><X size={20} /></button>
          <p className="pr-12 text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent-dark)]"><Bi lang={lang} mr="भक्तांसाठी आरती संग्रह" en="Aarti collection for devotees" /></p>
          <h2 className="mt-2 pr-12 font-display text-3xl text-[var(--primary-dark)] sm:text-4xl"><Bi lang={lang} mr="श्री दत्तांची आरती" en="Shri Datta Aarti" /></h2>
          <p className="mt-3 text-sm leading-6 text-[var(--muted-text)]"><Bi lang={lang} mr="आरती वाचताना शांतपणे भक्तिभावाने पठण करावे." en="Read or recite these aartis peacefully with devotion." /></p>
          <div className="mt-6 space-y-5">{aartiTexts.map((aarti, index) => <article key={aarti.titleEn} className="aarti-text-card rounded-2xl border border-[var(--border)] bg-[var(--surface-warm-light)] p-5 sm:p-6"><div className="flex items-start gap-3 border-b border-[var(--border)] pb-3"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--primary-dark)] text-xs font-bold text-[var(--accent-light)]">{index + 1}</span><h3 className="font-display text-xl leading-snug text-[var(--primary-dark)]"><Bi lang={lang} mr={aarti.titleMr} en={aarti.titleEn} /></h3></div><p className="aarti-lyrics mt-5 whitespace-pre-line text-[15px] leading-8 text-[var(--muted-text)]">{aarti.body}</p></article>)}</div>
          <p className="mt-6 text-center font-display text-lg text-[var(--accent-dark)]">ॐ · <Bi lang={lang} mr="राम कृष्ण हरी" en="Ram Krishna Hari" /></p>
        </div>
      </div> : null}
      {yatraOpen ? <div className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--overlay)]/80 p-4 backdrop-blur-md" role="dialog" aria-modal="true" aria-label="Yatra details" onClick={() => setYatraOpen(false)}><div className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-[2rem] bg-[var(--surface)] p-6 text-[var(--primary-dark)] shadow-2xl md:p-9" onClick={(event) => event.stopPropagation()}><button onClick={() => setYatraOpen(false)} className="absolute right-4 top-4 rounded-full border border-[var(--border)] p-2" aria-label="Close yatra details"><X size={20} /></button><p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent-dark)]"><Bi lang={lang} mr="२३ डिसेंबर २०२६ · बुधवार" en="23 December 2026 · Wednesday" /></p><h2 className="mt-2 pr-8 font-display text-3xl"><Bi lang={lang} mr="वार्षिक यात्रा / जत्रा माहिती" en="Annual yatra information" /></h2><div className="mt-6 grid gap-3 sm:grid-cols-2">{[{mr:"दर्शन व पूजा",en:"Darshan & puja",bodyMr:"सदर्शन, विशेष पूजा व अभिषेकाचे वेळापत्रक अधिकृत पोस्टरनुसार आहे.",bodyEn:"Darshan, special puja and abhishek timings follow the official schedule poster."},{mr:"मिरवणूक मार्ग",en:"Procession route",bodyMr:"मंदिर परिसर व गावातील मार्गाची अंतिम माहिती लवकरच जाहीर होईल.",bodyEn:"The final temple and village procession route will be announced soon."},{mr:"पार्किंग",en:"Parking",bodyMr:"भाविकांनी स्वयंसेवकांच्या सूचनेनुसार वाहनतळाचा वापर करावा.",bodyEn:"Please follow volunteers' directions for designated parking."},{mr:"निवास व महाप्रसाद",en:"Stay & mahaprasad",bodyMr:"निवास, भोजन आणि महाप्रसादासाठी आधी ८७६६९८८०८० वर संपर्क करा.",bodyEn:"Contact 9775757375 in advance for stay, meals and mahaprasad."}].map((item)=><div key={item.en} className="rounded-2xl border border-[var(--border)] bg-[var(--surface-warm)] p-5"><h3 className="font-display text-xl"><Bi lang={lang} mr={item.mr} en={item.en} /></h3><p className="mt-2 text-sm leading-6 text-[var(--muted-text)]"><Bi lang={lang} mr={item.bodyMr} en={item.bodyEn} /></p></div>)}</div><div className="yatra-schedule mt-6"><div className="mb-4 flex items-center gap-2"><CalendarDays size={18} className="text-[var(--accent-dark)]" /><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent-dark)]"><Bi lang={lang} mr="दोन दिवसांची यात्रा वेळापत्रक" en="Two-day yatra schedule" /></p><p className="mt-1 text-xs text-[var(--muted-text)]"><Bi lang={lang} mr="अधिकृत पोस्टरनुसार कार्यक्रम तपशील दिले आहेत." en="Programme details are based on the official schedule poster." /></p></div></div><div className="grid gap-4 md:grid-cols-2">{yatraSchedule.map((day) => <article key={day.dayEn} className="rounded-2xl border border-[var(--border)] bg-[var(--surface-warm)] p-5"><div className="border-b border-[var(--border)] pb-3"><p className="font-display text-xl text-[var(--primary-dark)]"><Bi lang={lang} mr={day.dayMr} en={day.dayEn} /></p><p className="mt-1 text-xs font-bold text-[var(--accent-dark)]"><Bi lang={lang} mr={day.windowMr} en={day.windowEn} /></p></div><div className="mt-4 space-y-3">{day.slots.map((slot) => <div key={slot.timeEn} className="flex gap-3"><span className="mt-0.5 min-w-[4.8rem] text-[11px] font-bold text-[var(--accent-dark)]"><Bi lang={lang} mr={slot.timeMr} en={slot.timeEn} /></span><span className="border-l border-[var(--accent-border)]/50 pl-3 text-xs leading-5 text-[var(--muted-text)]"><Bi lang={lang} mr={slot.labelMr} en={slot.labelEn} /></span></div>)}</div></article>)}</div></div><div className="mt-5 rounded-2xl bg-[var(--primary-dark)] p-5 text-[var(--cream-strong)]"><p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-[var(--gold-soft)]"><Phone size={15} /><Bi lang={lang} mr="आपत्कालीन / अधिकृत संपर्क" en="Emergency / official contact" /></p><a href="tel:9775757375" className="mt-2 inline-flex font-display text-2xl">9775757375</a></div></div></div> : null}

      {vachhalaOpen ? <div className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--overlay)]/80 p-4 backdrop-blur-md" role="dialog" aria-modal="true" aria-label="Vachhala Akka full profile" onClick={() => setVachhalaOpen(false)}>
        <div className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-[2rem] border border-[var(--gold-border)]/35 bg-[var(--surface)] p-6 text-[var(--primary-dark)] shadow-2xl md:p-10" onClick={(event) => event.stopPropagation()}>
          <button onClick={() => setVachhalaOpen(false)} className="absolute right-4 top-4 rounded-full border border-[var(--border)] bg-[var(--surface)] p-2 text-[var(--primary-dark)] shadow-sm" aria-label="Close Vachhala Akka profile"><X size={20} /></button>
          <div className="grid gap-7 md:grid-cols-[180px_1fr] md:items-start">
            <div><img src={images.portrait} alt="ब्रह्मकुमारी वच्छला आक्का" className="mx-auto aspect-[4/5] w-full max-w-[180px] rounded-[1.5rem] object-cover object-top shadow-lg" /><p className="mt-3 text-center text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--accent-dark)]"><Bi lang={lang} mr="स्थानाची सेवाभावी परंपरा" en="A devoted voice of the shrine's tradition" /></p></div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent-dark)]"><Bi lang={lang} mr="कथा · परंपरा · सेवा" en="Story · tradition · seva" /></p>
              <h2 className="mt-2 pr-8 font-display text-3xl text-[var(--primary-dark)] md:text-4xl"><Bi lang={lang} mr="ब्रह्मकुमारी वच्छला आक्का" en="Brahmakumari Vachhala Akka" /></h2>
              <button onClick={playStory} className="mt-4 inline-flex items-center gap-2 rounded-full bg-[var(--primary-dark)] px-4 py-2.5 text-xs font-bold text-[#ffe8ad] transition hover:bg-[var(--primary)]" aria-pressed={speaking}><Volume2 size={15} /><Bi lang={lang} mr={speaking ? "कथा थांबवा" : "मराठी कथा ऐका"} en={speaking ? "Stop narration" : "Listen in Marathi"} /></button>
              <div className="mt-5 rounded-2xl bg-[var(--surface-accent)] p-5"><p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-dark)]"><span className="font-display text-lg text-[var(--primary-dark)]">१९६३</span><Bi lang={lang} mr="बालपणीचे दिव्य दर्शन" en="A childhood divine vision" /></p><p className="mt-3 text-sm leading-7 text-[var(--muted-text)]"><Bi lang={lang} mr="वयाच्या अवघ्या दहाव्या वर्षी, उंबराच्या झाडाजवळ खेळत असताना त्यांना श्री गुरुदेव दत्त लख्ख प्रकाशरूपाने प्रकट झाले, अशी या स्थानाची परंपरागत कथा सांगितली जाते. या दिव्य दर्शनाने त्यांच्या पुढील संपूर्ण आयुष्याला कलाटणी मिळाली." en="According to the shrine's traditional account, at the age of ten, while playing near an Audumbar tree, Shri Gurudev Datta appeared to her as a radiant form of light. This divine vision transformed the course of her life." /></p></div>
            </div>
          </div>
          <div className="mt-7 grid gap-4 md:grid-cols-2">
            <article className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"><h3 className="font-display text-xl text-[var(--primary-dark)]"><Bi lang={lang} mr="अखंड पूजा आणि सेवा" en="Unbroken worship and service" /></h3><p className="mt-3 text-sm leading-7 text-[var(--muted-text)]"><Bi lang={lang} mr="त्या दिवसापासून आजतागायत वच्छला आक्का दत्तगुरूंना देवासमान मानून त्यांची अखंड पूजा-सेवा करत आहेत. आजीवन ब्रह्मचर्य पाळून त्या आजही या स्वयंभू स्थानी नित्यनेमाने देवपूजेत तल्लीन असतात." en="From that day to this, Vachhala Akka has revered Dattaguru as divine and continued unbroken worship and service. Having observed lifelong celibacy, she remains immersed in daily worship at this self-manifested shrine." /></p></article>
            <article className="rounded-2xl border border-[var(--accent-border)] bg-[var(--surface-warm-light)] p-5"><h3 className="font-display text-xl text-[var(--primary-dark)]"><Bi lang={lang} mr="औदुंबर वृक्षाची श्रद्धा" en="The Audumbar tradition" /></h3><p className="mt-3 text-sm leading-7 text-[var(--muted-text)]"><Bi lang={lang} mr="औदुंबराच्या दर्शनाने अनेक आजारी व्यक्ती बरे होऊ लागल्याची भक्तांची श्रद्धा आहे आणि या चमत्काराची वार्ता दूरवर पसरली." en="Devotees believe that many people began recovering after darshan of the Audumbar tree, and stories of this miracle spread far and wide." /></p></article>
            <article className="rounded-2xl border border-[var(--border)] bg-[var(--surface-warm)] p-5 md:col-span-2"><h3 className="font-display text-xl text-[var(--primary-dark)]"><Bi lang={lang} mr="भाविकांचे अनुभव" en="Devotee experiences" /></h3><p className="mt-3 text-sm leading-7 text-[var(--muted-text)]"><Bi lang={lang} mr="मनोरुग्ण, साखळदंडाने बांधलेले रुग्ण आणि दुर्धर आजाराने ग्रासलेले अनेक भाविक शिंगव्याला येऊन काही दिवस मुक्कामी राहिले — आणि बरे होऊन परतल्याचे अनुभव सांगितले जातात. येथे दर्शनासाठी येणाऱ्या प्रत्येक भाविकाला दैवी शक्तीचा प्रत्यक्ष अनुभव येतो, असा शिंगवे केशव येथील भाविकांचा अनुभव आहे." en="Devotional accounts are shared of people facing mental illness, severe illness and difficult circumstances who came to Shingave, stayed for a few days, and returned healed. Devotees at Shingave Keshav describe experiencing the divine presence directly when they come for darshan. These are traditional devotional accounts." /></p></article>
          </div>
          <p className="mt-6 text-center font-display text-lg text-[var(--accent-dark)]"><Bi lang={lang} mr="राम कृष्ण हरी" en="Ram Krishna Hari" /></p>
        </div>
      </div> : null}

      {lightbox ? <div className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--overlay)]/90 p-5 backdrop-blur-md" role="dialog" aria-modal="true" aria-label="Image preview" onClick={() => setLightbox(null)}><button onClick={() => setLightbox(null)} className="absolute right-5 top-5 rounded-full border border-white/20 p-2 text-white" aria-label="Close image"><X size={22} /></button><div onClick={(event) => event.stopPropagation()} className="max-h-[90vh] max-w-5xl"><img src={lightbox.src} alt={lightbox.mr} className="max-h-[80vh] w-auto rounded-2xl object-contain shadow-2xl" /><p className="mt-4 text-center font-display text-xl text-[var(--cream-gold)]"><Bi lang={lang} mr={lightbox.mr} en={lightbox.en} /></p></div></div> : null}
    </div>
  );
}
