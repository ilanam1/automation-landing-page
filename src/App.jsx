import React, { useState } from "react";
import {
  ArrowLeft,
  Bot,
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  Clock3,
  FileText,
  Mail,
  MessageCircle,
  PlayCircle,
  Rocket,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  Users,
  Workflow,
  Zap,
} from "lucide-react";

// קישור פנימי לשמירת פניות. לא מוצג ללקוח בדף.
const GOOGLE_SHEETS_WEB_APP_URL =
  "https://script.google.com/macros/s/AKfycbwW3K9Tx52tJ-AnqJLU34jFDTjoQte-ETS81_ttFz-jtTgn6mhaKfF240_e09XV4Qhnkw/exec";

// מספר WhatsApp שאליו תיפתח הפנייה.
// אם תרצה לשנות מספר: כתוב בפורמט 972 ואז המספר בלי 0 בהתחלה.
const WHATSAPP_PHONE = "972532849956";

const services = [
  {
    icon: <MessageCircle className="h-7 w-7" />,
    title: "אוטומציות לשירות לקוחות",
    description:
      "מענה ראשוני, תזכורות, הודעות המשך וניהול פניות — כדי שלקוחות יקבלו תגובה מהירה גם כשאתה עסוק.",
  },
  {
    icon: <Users className="h-7 w-7" />,
    title: "ניהול לידים ומעקב מכירות",
    description:
      "איסוף פניות, תיעוד סטטוס, תזכורות follow-up והעברת ליד לטיפול בזמן — בלי שלידים ייעלמו בין הודעות וצ׳אטים.",
  },
  {
    icon: <FileText className="h-7 w-7" />,
    title: "סדר במסמכים ותהליכים",
    description:
      "אוטומציות למסמכים, חשבוניות, טפסים, אישורים וקבצים שחוזרים על עצמם — כדי לצמצם עבודה ידנית וטעויות.",
  },
  {
    icon: <Bot className="h-7 w-7" />,
    title: "AI מותאם לעסק",
    description:
      "שימוש ב־AI לסיווג פניות, ניסוח תשובות, זיהוי דחיפות, סיכום מידע והפיכת תהליכים מורכבים לפשוטים יותר.",
  },
];

const automationExamples = [
  "לקוח משאיר פרטים → מתקבלת פנייה מסודרת ומוכנה להמשך טיפול",
  "לקוח קובע תור → נשלחת תזכורת אוטומטית לפני הפגישה",
  "ליד חדש נכנס → העסק מקבל התראה ומעקב follow-up",
  "חשבונית או מסמך מגיעים → התהליך מתועד ומסודר אוטומטית",
  "פנייה דחופה מתקבלת → נשלחת התראה מהירה לגורם המתאים",
  "סוף יום עבודה → מתקבל סיכום אוטומטי של פניות ומשימות פתוחות",
];

const steps = [
  {
    number: "01",
    title: "מאתרים איפה העסק מבזבז זמן וכסף",
    text: "בודקים אילו פעולות חוזרות על עצמן: הודעות, לידים, תורים, מסמכים, דוחות, שירות לקוחות או משימות ניהול.",
  },
  {
    number: "02",
    title: "בונים אוטומציה שמתאימה בדיוק לעסק",
    text: "לא משתמשים בפתרון כללי. בונים תהליך לפי הדרך שבה העסק שלך עובד בפועל, עם הכלים שכבר קיימים אצלך.",
  },
  {
    number: "03",
    title: "מפעילים, מודדים ומשפרים",
    text: "בודקים שהאוטומציה באמת חוסכת זמן, מפחיתה טעויות ומשפרת את השירות — ואז משפרים אותה לפי הצורך.",
  },
];

const stats = [
  { icon: <Clock3 className="h-5 w-5" />, value: "10+", label: "שעות עבודה שאפשר לחסוך בחודש" },
  { icon: <TrendingUp className="h-5 w-5" />, value: "3x", label: "תגובה מהירה יותר ללידים ופניות" },
  { icon: <Zap className="h-5 w-5" />, value: "24/7", label: "תהליכים שרצים גם כשהעסק סגור" },
];

const faqItems = [
  {
    question: "האם צריך להחליף את המערכות הקיימות בעסק?",
    answer:
      "לא. ברוב המקרים המטרה היא לחבר בין הכלים שכבר קיימים בעסק — כמו WhatsApp, Gmail, יומן, טפסים, CRM או מערכות אחרות — ולגרום להם לעבוד יחד בצורה חכמה.",
  },
  {
    question: "האם זה מתאים גם לעסק קטן?",
    answer:
      "כן. דווקא עסקים קטנים מרוויחים הרבה מאוטומציות, כי גם תהליך אחד קטן יכול לחסוך זמן, למנוע שכחה של לקוחות ולשפר את השירות בלי להוסיף עובדים.",
  },
  {
    question: "איך יודעים איזו אוטומציה מתאימה לעסק שלי?",
    answer:
      "מתחילים משיחה קצרה שבה מבינים איפה יש עומס, איפה יש פעולות שחוזרות על עצמן, ואיפה העסק מפסיד זמן או כסף. משם בוחרים תהליך אחד להתחלה.",
  },
  {
    question: "האם אפשר להתחיל מאוטומציה אחת בלבד?",
    answer:
      "כן. מומלץ להתחיל מתהליך אחד ברור, לראות שהוא עובד ונותן ערך, ורק לאחר מכן להרחיב לאוטומציות נוספות בעסק.",
  },
];

function App() {
  const [openFaq, setOpenFaq] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    business: "",
    automationType: "",
    message: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const saveLead = async () => {
    if (!GOOGLE_SHEETS_WEB_APP_URL || GOOGLE_SHEETS_WEB_APP_URL.includes("PASTE_YOUR")) {
      return;
    }

    const payload = {
      name: formData.name,
      phone: formData.phone,
      business: formData.business,
      automationType: formData.automationType,
      message: formData.message,
      source: "Automation Landing Page",
      createdAt: new Date().toISOString(),
    };

    await fetch(GOOGLE_SHEETS_WEB_APP_URL, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify(payload),
    });
  };

  const openWhatsapp = () => {
    const text = `שלום, אני ${formData.name}.\n\nיש לי עסק בתחום: ${formData.business}.\nטלפון: ${formData.phone}.\nאני מתעניין/ת באוטומציה מסוג: ${formData.automationType}.\n\nפירוט קצר:\n${formData.message}`;

    const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage("");

    try {
      await saveLead();
      setSubmitMessage("תודה! הפנייה התקבלה. עכשיו תיפתח שיחת WhatsApp להמשך תיאום.");
      openWhatsapp();

      setFormData({
        name: "",
        phone: "",
        business: "",
        automationType: "",
        message: "",
      });
    } catch (error) {
      console.error("Error saving lead:", error);
      setSubmitMessage("תודה! אפשר להמשיך את הפנייה דרך WhatsApp.");
      openWhatsapp();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main dir="rtl" className="min-h-screen overflow-hidden bg-[#050816] text-white">
      <section className="relative border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.22),transparent_36%),radial-gradient(circle_at_bottom_right,rgba(139,92,246,0.22),transparent_35%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.06),transparent_42%)]" />
        <div className="absolute left-8 top-24 hidden h-28 w-28 rounded-full border border-cyan-300/20 lg:block" />
        <div className="absolute bottom-20 right-12 hidden h-40 w-40 rounded-full border border-violet-300/20 lg:block" />

        <nav className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-300 to-violet-400 text-slate-950 shadow-2xl shadow-cyan-500/20">
              <Zap className="h-6 w-6" />
            </div>
            <div>
              <p className="text-lg font-black tracking-tight">NeuraFlow Automation</p>
              <p className="text-xs text-slate-400">אוטומציות מותאמות אישית לעסקים</p>
            </div>
          </div>

          <div className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
            <a href="#services" className="transition hover:text-white">
              פתרונות
            </a>
            <a href="#examples" className="transition hover:text-white">
              דוגמאות
            </a>
            <a href="#process" className="transition hover:text-white">
              תהליך
            </a>
            <a
              href="#contact"
              className="rounded-full bg-white px-5 py-3 font-bold text-slate-950 transition hover:bg-cyan-200"
            >
              בדיקת התאמה
            </a>
          </div>
        </nav>

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 pt-10 lg:grid-cols-[1.05fr_0.95fr] lg:pb-28 lg:pt-16">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-100 shadow-lg shadow-cyan-950/30 backdrop-blur">
              <Sparkles className="h-4 w-4" />
              פחות עבודה ידנית • פחות טעויות • יותר זמן לעסק
            </div>

            <h1 className="max-w-4xl text-4xl font-black leading-tight tracking-tight md:text-6xl lg:text-7xl">
              העסק שלך עובד קשה מדי על דברים שאפשר להפוך לאוטומטיים
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 md:text-xl">
              אני בונה אוטומציות חכמות שמחברות בין הכלים בעסק שלך, חוסכות זמן וכסף, מצמצמות טעויות ומאפשרות לך לטפל ביותר לקוחות בלי להעמיס על עצמך או על הצוות.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-l from-cyan-300 to-violet-300 px-7 py-4 font-black text-slate-950 shadow-2xl shadow-cyan-500/20 transition hover:scale-[1.02]"
              >
                בדוק מה אפשר לאוטומט בעסק שלך
                <ArrowLeft className="h-5 w-5 transition group-hover:-translate-x-1" />
              </a>
              <a
                href="#examples"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-4 font-bold text-white backdrop-blur transition hover:bg-white/10"
              >
                לראות דוגמאות לאוטומציות
                <PlayCircle className="h-5 w-5" />
              </a>
            </div>

            <div className="mt-10 grid max-w-3xl gap-4 sm:grid-cols-3">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-3xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-300/10 text-cyan-300">
                    {stat.icon}
                  </div>
                  <p className="text-3xl font-black text-white">{stat.value}</p>
                  <p className="mt-1 text-sm leading-6 text-slate-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-cyan-400/20 to-violet-500/20 blur-2xl" />
            <div className="relative rounded-[2rem] border border-white/10 bg-white/10 p-4 shadow-2xl backdrop-blur-xl">
              <div className="rounded-[1.5rem] bg-[#0B1020] p-5">
                <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="font-black">Automation Impact Board</p>
                    <p className="text-sm text-slate-400">איך אוטומציה משפיעה על העסק</p>
                  </div>
                  <div className="rounded-full bg-emerald-400/10 px-3 py-1 text-sm font-bold text-emerald-300">
                    Active
                  </div>
                </div>

                <div className="space-y-4">
                  {[
                    ["פחות משימות חוזרות", "פעולות שחוזרות כל יום עוברות לתהליך אוטומטי", Workflow],
                    ["תגובה מהירה ללקוחות", "פניות ולידים מקבלים טיפול מהיר ומסודר", MessageCircle],
                    ["פחות טעויות", "פחות העתקות ידניות, פחות שכחות ופחות כפילויות", ShieldCheck],
                    ["יותר שליטה", "העסק מקבל תהליך ברור במקום בלגן של הודעות וקבצים", TrendingUp],
                  ].map(([title, text, Icon]) => (
                    <div
                      key={title}
                      className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:bg-white/[0.08]"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-300/10 text-cyan-300">
                        <Icon className="h-6 w-6" />
                      </div>
                      <div className="flex-1">
                        <p className="font-bold">{title}</p>
                        <p className="text-sm leading-6 text-slate-400">{text}</p>
                      </div>
                      <CheckCircle2 className="h-5 w-5 text-emerald-300" />
                    </div>
                  ))}
                </div>

                <div className="mt-5 rounded-3xl bg-gradient-to-l from-cyan-300 to-violet-300 p-5 text-slate-950">
                  <p className="text-sm font-black">המטרה</p>
                  <p className="mt-1 text-4xl font-black">עסק יעיל יותר</p>
                  <p className="mt-2 text-sm leading-6 text-slate-800">
                    אותו צוות, פחות עומס, יותר סדר ויותר זמן להתעסק במה שבאמת מכניס כסף.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="relative mx-auto max-w-7xl px-6 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-sm font-bold text-cyan-300">פתרונות לעסקים</p>
          <h2 className="text-3xl font-black md:text-5xl">אוטומציות שנבנות לפי הבעיות האמיתיות של העסק</h2>
          <p className="mt-4 text-lg leading-8 text-slate-300">
            לא כל עסק צריך את אותה אוטומציה. המטרה היא לזהות איפה יש עומס, איפה יש בזבוז זמן, ואיפה תהליך חכם יכול לחסוך כסף כבר מהחודש הראשון.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <article
              key={service.title}
              className="group rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-xl shadow-black/10 transition hover:-translate-y-2 hover:border-cyan-300/30 hover:bg-white/[0.07]"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-300/10 text-cyan-300 transition group-hover:scale-110">
                {service.icon}
              </div>
              <h3 className="text-xl font-black">{service.title}</h3>
              <p className="mt-3 leading-7 text-slate-400">{service.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="examples" className="border-y border-white/10 bg-white/[0.03]">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="mb-3 text-sm font-bold text-cyan-300">דוגמאות למה שאפשר לבנות</p>
            <h2 className="text-3xl font-black md:text-5xl">מתהליכים קטנים שחוסכים זמן ועד מערכת עבודה שלמה</h2>
            <p className="mt-4 text-lg leading-8 text-slate-300">
              אפשר להתחיל מאוטומציה אחת פשוטה, כמו טיפול בלידים או תזכורות ללקוחות, ובהמשך לחבר עוד תהליכים עד שהעסק עובד בצורה מסודרת וחכמה יותר.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {automationExamples.map((item) => (
              <div key={item} className="flex gap-3 rounded-3xl border border-white/10 bg-[#0B1020] p-5">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-cyan-300" />
                <p className="leading-7 text-slate-200">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-sm font-bold text-cyan-300">איך מתחילים?</p>
            <h2 className="text-3xl font-black md:text-5xl">תהליך קצר שמוביל לפתרון פרקטי</h2>
          </div>
          <Rocket className="hidden h-12 w-12 text-cyan-300 md:block" />
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {steps.map((step) => (
            <article key={step.number} className="rounded-3xl border border-white/10 bg-white/[0.04] p-7">
              <p className="text-5xl font-black text-cyan-300/30">{step.number}</p>
              <h3 className="mt-5 text-2xl font-black">{step.title}</h3>
              <p className="mt-4 leading-8 text-slate-400">{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-gradient-to-l from-cyan-300 to-violet-300 text-slate-950">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 py-14 md:grid-cols-[1fr_auto]">
          <div>
            <h2 className="text-3xl font-black md:text-4xl">כל שעה שהעסק מבזבז ידנית — עולה כסף</h2>
            <p className="mt-3 max-w-2xl text-lg leading-8 text-slate-800">
              אוטומציה טובה לא באה להחליף את העסק. היא באה להוריד ממנו עומס, לעשות סדר, ולתת לך יותר זמן להתמקד בלקוחות וברווחיות.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-7 py-4 font-bold text-white transition hover:bg-slate-800"
          >
            רוצה לבדוק חיסכון אפשרי?
            <ArrowLeft className="h-5 w-5" />
          </a>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-2">
        <div>
          <p className="mb-3 text-sm font-bold text-cyan-300">שאלות נפוצות</p>
          <h2 className="text-3xl font-black md:text-5xl">לפני שבונים אוטומציה</h2>
          <p className="mt-4 text-lg leading-8 text-slate-300">
            המטרה היא להתחיל חכם: לבחור תהליך אחד שבאמת מפריע לעסק, לבנות לו פתרון פשוט, ואז להרחיב רק כשיש ערך ברור.
          </p>
        </div>

        <div className="space-y-4">
          {faqItems.map((faq, index) => (
            <div key={faq.question} className="rounded-3xl border border-white/10 bg-white/[0.04]">
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                className="flex w-full items-center justify-between gap-4 p-5 text-right font-bold"
              >
                {faq.question}
                <ChevronDown className={`h-5 w-5 shrink-0 transition ${openFaq === index ? "rotate-180" : ""}`} />
              </button>
              {openFaq === index && <p className="px-5 pb-5 leading-8 text-slate-400">{faq.answer}</p>}
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-6 pb-20">
        <div className="grid overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] shadow-2xl shadow-black/20 lg:grid-cols-2">
          <div className="relative p-8 md:p-12">
            <div className="absolute left-8 top-8 h-24 w-24 rounded-full bg-cyan-300/10 blur-2xl" />
            <div className="relative">
              <p className="mb-3 text-sm font-bold text-cyan-300">בדיקת התאמה ראשונית</p>
              <h2 className="text-3xl font-black md:text-5xl">רוצה לדעת איזו אוטומציה יכולה לחסוך לך זמן וכסף?</h2>
              <p className="mt-4 text-lg leading-8 text-slate-300">
                מלא כמה פרטים על העסק ועל התהליך שהכי מעיק עליך, ואחזור אליך עם כיוון ראשוני לאוטומציה שיכולה להתאים.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-3 text-slate-300">
                  <ShieldCheck className="h-5 w-5 text-cyan-300" />
                  בדיקה ראשונית ללא התחייבות
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <Mail className="h-5 w-5 text-cyan-300" />
                  התאמה לפי תחום העסק והכלים שכבר קיימים אצלך
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <Zap className="h-5 w-5 text-cyan-300" />
                  הצעה לתהליך ראשון שאפשר לאוטומט במהירות
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="bg-[#0B1020] p-8 md:p-12">
            <div className="grid gap-5">
              <label className="grid gap-2">
                <span className="font-bold">שם מלא</span>
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 outline-none transition placeholder:text-slate-600 focus:border-cyan-300"
                  placeholder="לדוגמה: דניאל כהן"
                />
              </label>

              <label className="grid gap-2">
                <span className="font-bold">טלפון</span>
                <input
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 outline-none transition placeholder:text-slate-600 focus:border-cyan-300"
                  placeholder="050-0000000"
                />
              </label>

              <label className="grid gap-2">
                <span className="font-bold">תחום העסק</span>
                <input
                  name="business"
                  value={formData.business}
                  onChange={handleChange}
                  required
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 outline-none transition placeholder:text-slate-600 focus:border-cyan-300"
                  placeholder="קליניקה, חנות, משרד, יופי, שירותים..."
                />
              </label>

              <label className="grid gap-2">
                <span className="font-bold">איזה תהליך הכי היית רוצה לייעל?</span>
                <select
                  name="automationType"
                  value={formData.automationType}
                  onChange={handleChange}
                  required
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-white outline-none transition focus:border-cyan-300"
                >
                  <option className="bg-slate-900" value="">
                    בחר אפשרות
                  </option>
                  <option className="bg-slate-900" value="שירות לקוחות והודעות">
                    שירות לקוחות והודעות
                  </option>
                  <option className="bg-slate-900" value="ניהול לידים ומכירות">
                    ניהול לידים ומכירות
                  </option>
                  <option className="bg-slate-900" value="תורים ותזכורות">
                    תורים ותזכורות
                  </option>
                  <option className="bg-slate-900" value="מסמכים וחשבוניות">
                    מסמכים וחשבוניות
                  </option>
                  <option className="bg-slate-900" value="AI וסיווג פניות">
                    AI וסיווג פניות
                  </option>
                  <option className="bg-slate-900" value="לא בטוח, צריך ייעוץ">
                    לא בטוח, צריך ייעוץ
                  </option>
                </select>
              </label>

              <label className="grid gap-2">
                <span className="font-bold">מה קורה היום בעסק?</span>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="resize-none rounded-2xl border border-white/10 bg-white/5 px-4 py-4 outline-none transition placeholder:text-slate-600 focus:border-cyan-300"
                  placeholder="לדוגמה: אני מקבל הרבה פניות בוואטסאפ, שוכח לחזור ללקוחות, ורוצה תהליך מסודר שיעזור לי לעקוב אחרי הכול..."
                />
              </label>

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-l from-cyan-300 to-violet-300 px-7 py-4 font-black text-slate-950 transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? "שולח פנייה..." : "קבלת בדיקת התאמה ראשונית"}
                <ArrowLeft className="h-5 w-5" />
              </button>

              {submitMessage && (
                <p className="rounded-2xl border border-cyan-300/20 bg-cyan-300/10 p-4 text-center text-sm text-cyan-100">
                  {submitMessage}
                </p>
              )}

              <p className="text-center text-sm leading-6 text-slate-500">
                הפרטים ישמשו לחזרה אליך ולבדיקת התאמה ראשונית בלבד.
              </p>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}

export default App;
