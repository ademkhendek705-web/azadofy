"use client";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { WILAYAS, STATUS, COLORS, DA } from "@/lib/data";
import { Wallet, TrendingUp, ShoppingBag, CheckCircle2, Truck, Plug, LayoutDashboard } from "lucide-react";
const D = ["السبت", "الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة"];
export default function Dashboard() {
  const [tab, setTab] = useState("home");
  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-6">
      <div className="flex gap-2">
        {[["home", "نظرة عامة", LayoutDashboard], ["int", "الربط", Plug]].map(([k, l, I]) => <button key={k} onClick={() => setTab(k)} className={tab === k ? "btn" : "btn2"}><I size={16} />{l}</button>)}
      </div>
      {tab === "home" ? <><Kpis /><div className="grid gap-4 lg:grid-cols-3"><Chart /><WalletCard /></div><Orders /></> : <Integrations />}
    </div>);
}
function Kpis() {
  const s = useStore();
  const k = [[TrendingUp, "إجمالي المبيعات", DA(s.sales)], [ShoppingBag, "عدد الطلبيات", s.count], [CheckCircle2, "نسبة التأكيد", s.confirmRate + "%"], [Truck, "نسبة التسليم", s.deliveryRate + "%"]];
  return <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{k.map(([I, l, v]) => <div key={l} className="card"><I size={18} className="text-emerald-400" /><div className="mt-2 text-xl font-extrabold sm:text-2xl">{v}</div><div className="text-xs text-neutral-400">{l}</div></div>)}</div>;
}
function Chart() {
  const { days } = useStore(), max = Math.max(...days, 1);
  const pts = days.map((d, i) => `${20 + i * 60},${130 - (d / max) * 100}`).join(" ");
  return (
    <div className="card lg:col-span-2"><h3 className="mb-3 font-bold">تطور المبيعات (7 أيام)</h3>
      <svg viewBox="0 0 400 160" className="w-full"><defs><linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#34d399" stopOpacity=".4" /><stop offset="1" stopColor="#34d399" stopOpacity="0" /></linearGradient></defs>
        <polygon points={`20,130 ${pts} 380,130`} fill="url(#a)" /><polyline points={pts} fill="none" stroke="#34d399" strokeWidth="3" strokeLinejoin="round" />
        {days.map((d, i) => <g key={i} className="group"><circle cx={20 + i * 60} cy={130 - (d / max) * 100} r="5" fill="#34d399" /><text x={20 + i * 60} y="150" textAnchor="middle" fontSize="10" fill="#a3a3a3">{D[i]}</text><text x={20 + i * 60} y={120 - (d / max) * 100} textAnchor="middle" fontSize="10" fill="#fff" className="opacity-0 transition group-hover:opacity-100">{Math.round(d / 1000)}k</text></g>)}
      </svg></div>);
}
function WalletCard() {
  const s = useStore();
  return (
    <div className="card space-y-3 border-amber-400/20">
      <h3 className="flex items-center gap-2 font-bold"><Wallet size={18} className="text-amber-400" />حالة الحساب والمحفظة</h3>
      <div><div className="mb-1 flex justify-between text-xs text-neutral-400"><span>المبيعات المجانية المتبقية</span><b className="text-emerald-400">{s.freeLeft} / 10</b></div>
        <div className="h-2 rounded-full bg-white/10"><div className="h-2 rounded-full bg-emerald-400 transition-all duration-700" style={{ width: `${s.freeLeft * 10}%` }} /></div></div>
      <div className="text-3xl font-extrabold">{DA(s.balance)}</div>
      <div className="flex justify-between text-sm text-neutral-400"><span>عمولة مستقطعة (4%)</span><b className="text-amber-300">{DA(s.fees)}</b></div>
      <div className="grid grid-cols-2 gap-2"><button className="btn !py-2 text-sm" onClick={() => s.topup(5000)}>BaridiMob +5000</button><button className="btn2 !py-2 text-sm" onClick={() => s.topup(5000)}>CCP +5000</button></div>
      <p className="text-xs text-neutral-500">شحن الرصيد (محاكاة): اضغط لإضافة 5000 دج.</p>
    </div>);
}
function Orders() {
  const s = useStore(), [f, setF] = useState("all"), [w, setW] = useState("");
  const rows = s.list.filter((o) => (f === "all" || o.status === f) && (!w || o.wilaya === w)).reverse();
  return (
    <div className="card !p-0 overflow-hidden">
      <div className="flex flex-wrap items-center gap-2 border-b border-white/10 p-4"><h3 className="ml-auto font-bold">الطلبيات المباشرة</h3>
        <select className="inp !w-auto" value={f} onChange={(e) => setF(e.target.value)}><option value="all">كل الحالات</option>{Object.entries(STATUS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
        <select className="inp !w-auto" value={w} onChange={(e) => setW(e.target.value)}><option value="">كل الولايات</option>{WILAYAS.map((x) => <option key={x}>{x}</option>)}</select></div>
      <div className="overflow-x-auto"><table className="w-full min-w-[820px] text-sm">
        <thead className="bg-white/5 text-neutral-400"><tr>{["#", "الاسم", "الهاتف", "الولاية", "المنتج", "السعر", "العمولة", "الحالة"].map((h) => <th key={h} className="p-3 text-right font-medium">{h}</th>)}</tr></thead>
        <tbody>{rows.map((o) => (
          <tr key={o.id} className="border-t border-white/5 transition hover:bg-white/[0.03]">
            <td className="p-3 text-neutral-500">{o.id}</td><td className="p-3 font-semibold">{o.name}</td><td className="p-3" dir="ltr">{o.phone}</td><td className="p-3">{o.wilaya}</td><td className="p-3">{o.product}</td><td className="p-3">{DA(o.price)}</td>
            <td className="p-3">{o.free ? <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 text-emerald-300">مجاني</span> : o.status === "cancelled" ? "—" : DA(o.fee)}</td>
            <td className="p-3"><select value={o.status} onChange={(e) => s.setStatus(o.id, e.target.value)} className={`rounded-lg border-0 px-2 py-1 text-xs font-bold outline-none ${COLORS[o.status]}`}>{Object.entries(STATUS).map(([k, v]) => <option key={k} value={k} className="bg-neutral-900 text-white">{v}</option>)}</select></td>
          </tr>))}</tbody></table>
        {!rows.length && <p className="p-8 text-center text-neutral-500">لا توجد طلبيات مطابقة</p>}</div>
    </div>);
}
function Integrations() {
  const [on, setOn] = useState({});
  const items = [["Yalidine", ["API ID", "API Token"]], ["ZR Express", ["Tenant ID", "API Key"]], ["Google Sheets", ["Spreadsheet URL"]]];
  return (
    <div className="grid gap-4 md:grid-cols-3">{items.map(([n, fl]) => (
      <div key={n} className="card space-y-3"><div className="flex items-center justify-between"><h3 className="font-bold">{n}</h3><span className={`rounded-full px-2 py-0.5 text-xs ${on[n] ? "bg-emerald-500/15 text-emerald-300" : "bg-white/10 text-neutral-400"}`}>{on[n] ? "متصل" : "غير متصل"}</span></div>
        {fl.map((x) => <input key={x} className="inp" placeholder={x} dir="ltr" />)}
        <button className={on[n] ? "btn2 w-full" : "btn w-full"} onClick={() => setOn({ ...on, [n]: !on[n] })}>{on[n] ? "فصل الربط" : "حفظ وربط"}</button></div>))}</div>);
}
