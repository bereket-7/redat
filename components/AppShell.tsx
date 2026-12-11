"use client";
import Link from "next/link";
import { useEffect, useState, createContext, useContext } from "react";
import { Menu, X, Send } from "lucide-react";
const LangContext = createContext<any>(null);
export const useLang = () => useContext(LangContext);
const copy:any = {
 am:{start:"ვარჯიშის დაწყება",practice:"ვარჯიში",mock:"საცდელი გამოცდა",signs:"საგზაო ნიშნები",progress:"ჩემი პროგრესი",upgrade:"პრემიუმი",schools:"ავტოსკოლები",home:"მთავარი"},
 en:{start:"Start Practicing",practice:"Practice",mock:"Mock Exam",signs:"Road Signs",progress:"My Progress",upgrade:"Upgrade",schools:"Driving Schools",home:"Home"}
};
export function AppShell({children}:{children:React.ReactNode}) {
 const [lang,setLang]=useState("am"),[open,setOpen]=useState(false);
 useEffect(()=>{const saved=localStorage.getItem("redat_lang");if(saved)setLang(saved)},[]);
 const change=(v:string)=>{setLang(v);localStorage.setItem("redat_lang",v)};
 const t=(key:string)=>copy[lang]?.[key]||copy.en[key]||key;
 const links=[["/",t("home")],["/practice",t("practice")],["/mock-exam",t("mock")],["/road-signs",t("signs")],["/progress",t("progress")],["/upgrade",t("upgrade")],["/driving-schools",t("schools")]];
 return <LangContext.Provider value={{lang,setLang:change,t}}><header className="site-header"><div className="nav-wrap"><Link className="logo" href="/">REDAT<span>.</span></Link><nav className={open?"nav-links show":"nav-links"}>{links.map(([href,label])=><Link onClick={()=>setOpen(false)} href={href} key={href}>{label}</Link>)}</nav><div className="nav-tools"><button className="lang-toggle" onClick={()=>change(lang==="am"?"en":"am")}>{lang==="am"?"አማርኛ":"English"} <span>⌄</span></button><button className="menu-btn" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button></div></div></header>
 <div>{children}</div><footer className="footer"><div className="wrap footer-inner"><div><Link className="logo" href="/">REDAT<span>.</span></Link><p>Practice smarter. Drive safer.</p></div><div><strong>Contact</strong><p>Email: hello@redat.example</p><p>Telegram: <a href="https://t.me/YOUR_TELEGRAM_LINK" target="_blank" rel="noreferrer">@YOUR_TELEGRAM_LINK</a></p></div><p className="disclaimer">Practice tool only. Not an official government service.</p></div></footer><a className="telegram-float" href="https://t.me/YOUR_TELEGRAM_LINK" target="_blank" rel="noreferrer"><Send size={18}/> Chat on Telegram</a>
 </LangContext.Provider>
}
