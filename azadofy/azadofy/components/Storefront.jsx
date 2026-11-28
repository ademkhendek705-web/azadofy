"use client";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { WILAYAS, PRODUCT, shipFee, DA } from "@/lib/data";
import { ShieldCheck, Truck, CheckCircle2, Watch } from "lucide-react";
export default function Storefront() {
  const { addOrder } = useStore();
  const [f, setF] = useState({ name: "", phone: "", wilaya: "الجزائر", qty: 1 }), [done, setDone] = useState(false);
  const ship = shipFee(f.wilaya), total = PRODUCT.price * f.qty + ship;
  const ok = f.name.trim().length > 2 && /^0[567]\d{8}$/.test(f.phone);
  const submit = () => { addOrder({ name: f.name, phone: f.phone, wilaya: f.wilaya, product: PRODUCT.name + (f.qty > 1 ? ` ×${f.qty}` : ""), price: total }); setDone(true); setF({ ...f, name: "", phone: "", qty: 1 }); };
  return (
    <div className="mx-auto grid max-w-5xl gap-8 px-4 py-8 md:grid-cols-2">
      <div className="card grid place-items-center bg-gradient-to-br from-neutral-900 to-neutral-800 py-16"><Watch size={140} className="animate-fl text-emerald-400" strokeWidth={1.2} />
        <div className="mt-6 text-center"><h1 className="text-2xl font-extrabold">{PRODUCT.name}</h1><div className="mt-1 text-3xl font-extrabold text-amber-300">{DA(PRODUCT.price)}</div>
          <div className="mt-4 flex justify-center gap-4 text-xs text-neutral-400"><span className="flex items-center gap-1"><ShieldCheck size={14} />ضمان سنة</span><span className="flex items-center gap-1"><Truck size={14} />الدفع عند الاستلام</span></div></div></div>
      <div className="card space-y-3"><h2 className="text-lg font-bold">اطلب الآن — الدفع عند الاستلام</h2>
        {done && <div className="flex items-center gap-2 rounded-xl bg-emerald-500/15 p-3 text-sm text-emerald-300"><CheckCircle2 size={18} />تم إرسال طلبك! ظهر في لوحة التاجر.</div>}
        <input className="inp" placeholder="الاسم الكامل" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
        <input className="inp" placeholder="رقم الهاتف 05XXXXXXXX" dir="ltr" inputMode="numeric" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} />
        <select className="inp" value={f.wilaya} onChange={(e) => setF({ ...f, wilaya: e.target.value })}>{WILAYAS.map((w) => <option key={w}>{w}</option>)}</select>
        <div className="flex items-center gap-3"><span className="text-sm text-neutral-400">الكمية</span><button className="btn2 !px-3 !py-1" onClick={() => setF({ ...f, qty: f.qty + 1 })}>+</button><b>{f.qty}</b><button className="btn2 !px-3 !py-1" onClick={() => setF({ ...f, qty: Math.max(1, f.qty - 1) })}>−</button></div>
        <div className="space-y-1 rounded-xl bg-neutral-900 p-3 text-sm"><div className="flex justify-between"><span>المنتج</span><span>{DA(PRODUCT.price * f.qty)}</span></div><div className="flex justify-between"><span>التوصيل إلى {f.wilaya}</span><span>{DA(ship)}</span></div><div className="flex justify-between border-t border-white/10 pt-1 text-lg font-extrabold text-emerald-400"><span>الإجمالي</span><span>{DA(total)}</span></div></div>
        <button className="btn w-full disabled:opacity-40" disabled={!ok} onClick={submit}>تأكيد الطلب</button>
        {!ok && <p className="text-xs text-neutral-500">أدخل اسماً ورقم هاتف جزائرياً صحيحاً.</p>}</div>
    </div>);
}
