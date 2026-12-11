"use client";
import Link from "next/link";
import { ArrowRight, BookOpen, ChartNoAxesCombined, ShieldCheck, CheckCircle2 } from "lucide-react";
import { useLang } from "@/components/AppShell";
export default function Home() {
 const {lang,t} = useLang();
 const benefits = [
  {icon:BookOpen, title:lang==="am"?"ივარჯიშეთ ყველგან":"Practice anywhere", desc:lang==="am"?"ისწავლეთ ტელეფონით, თქვენთვის მოსახერხებელ დროს.":"Learn on your phone, whenever it suits you."},
  {icon:ShieldCheck,title:lang==="am"?"რეალური გამოცდის სიმულაცია":"Real exam simulation",desc:lang==="am"?"შეამოწმეთ ცოდნა დროით შეზღუდულ საცდელ გამოცდაში.":"Test yourself with a timed mock exam."},
  {icon:ChartNoAxesCombined,title:lang==="am"?"აკონტროლეთ პროგრესი":"Track your progress",desc:lang==="am"?"ნახეთ შედეგები და აღმოაჩინეთ გასაუმჯობესებელი თემები.":"See results and identify topics to improve."}
 ];
 return <main>
  <section className="hero wrap">
   <div className="hero-copy">
    <span className="eyebrow">{lang==="am"?"მართვის მოწმობის თეორიის მომზადება":"DRIVING THEORY EXAM PREP"}</span>
    <h1>{lang==="am"?"მართვის გამოცდას თავდაჯერებულად შეხვდი.":"Get ready to pass your driving theory test."}</h1>
    <p>{lang==="am"?"REDAT გეხმარებათ საგზაო ნიშნებისა და მოძრაობის წესების სწავლაში — ქართულად არა, სრულად ამჰარულად ან ინგლისურად. ივარჯიშეთ მოკლე სესიებით და აკონტროლეთ თქვენი ცოდნა.":"REDAT helps you learn road signs and traffic rules in Amharic or English. Practice in short sessions and understand where you need more work."}</p>
    <div className="hero-actions"><Link className="btn btn-primary" href="/practice">{t("start")} <ArrowRight size={18}/></Link><Link className="btn btn-outline" href="/mock-exam">{lang==="am"?"საცდელი გამოცდა":"Try a mock exam"}</Link></div>
    <small className="muted">{lang==="am"?"20 საცდელი კითხვა • მობილურზე მორგებული":"20 sample questions • Built for mobile"}</small>
   </div>
   <div className="hero-art" aria-label="Driving practice illustration"><div className="sun-disc">REDAT</div><div className="road"><div className="road-line"/></div><div className="sign sign-one">⚠️</div><div className="sign sign-two">🛑</div><div className="car">🚙</div></div>
  </section>
  <section className="section wrap"><div className="section-head"><span className="eyebrow">{lang==="am"?"რატომ REDAT":"WHY REDAT"}</span><h2>{lang==="am"?"მარტივი სწავლა. მეტი თავდაჯერება.":"Simple learning. More confidence."}</h2></div><div className="grid-3">{benefits.map(({icon:Icon,title,desc})=><article className="card benefit" key={title}><div className="icon-box"><Icon size={23}/></div><h3>{title}</h3><p>{desc}</p></article>)}</div></section>
  <section className="pricing-section"><div className="wrap"><div className="section-head"><span className="eyebrow">{lang==="am"?"ფასები":"PRICING"}</span><h2>{lang==="am"?"დაიწყეთ უფასოდ":"Start free. Upgrade when ready."}</h2></div><div className="grid-2 pricing">
   <article className="card price-card"><span className="plan">{lang==="am"?"უფასო":"FREE"}</span><div className="price">0 <small>ETB</small></div><p>{lang==="am"?"ყოველდღიური ვარჯიშისთვის":"For daily practice"}</p><ul><li><CheckCircle2/>10 questions per day</li><li><CheckCircle2/>Basic progress tracking</li><li><CheckCircle2/>All five categories</li></ul><Link className="btn btn-outline full" href="/practice">{lang==="am"?"დაწყება":"Get started"}</Link></article>
   <article className="card price-card premium"><span className="plan">PREMIUM</span><div className="price">200 <small>ETB</small></div><p>{lang==="am"?"ერთჯერადი გადახდა":"One-time payment"}</p><ul><li><CheckCircle2/>Unlimited practice</li><li><CheckCircle2/>Unlimited mock exams</li><li><CheckCircle2/>Mistake review and progress</li></ul><Link className="btn btn-primary full" href="/upgrade">{lang==="am"?"პრემიუმზე გადასვლა":"Upgrade to Premium"}</Link></article>
  </div></div></section>
  <section className="section wrap"><div className="section-head"><span className="eyebrow">FAQ</span><h2>{lang==="am"?"ხშირად დასმული კითხვები":"Frequently asked questions"}</h2></div><div className="faq-list">
   {[["Is REDAT an official exam site?","No. REDAT is an independent practice demo, not a government service."],["Can I use it in Amharic?","Yes. Switch between Amharic and English in the header."],["How does Premium work?","The demo shows a manual payment flow. Use DEMO2026 in the unlock field to preview Premium."],["Are the questions official?","No. All included questions are samples and must be verified against the official Ethiopian driving manual."]].map(([q,a])=><details className="faq card" key={q}><summary>{q}</summary><p>{a}</p></details>)}
  </div></section>
  <section className="bottom-cta wrap"><h2>{lang==="am"?"მზად ხართ დასაწყებად?":"Ready to get started?"}</h2><p>{lang==="am"?"დღესვე დაიწყეთ მცირე ნაბიჯებით.":"Build confidence one question at a time."}</p><Link className="btn btn-primary" href="/practice">{t("start")} <ArrowRight size={18}/></Link></section>
 </main>
}
