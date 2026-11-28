"use client";
import { useState } from "react";
import { Zap, Truck, Sheet, ClipboardList, Rocket, Check } from "lucide-react";
import { DA } from "@/lib/data";
const feats = [[Zap, "سرعة تحميل فائقة", "متاجر خفيفة تفتح في أقل من ثانيتين حتى على شبكات 3G."], [Truck, "ربط مباشر بالتوصيل", "Yalidine و ZR Express: إرسال الطرود وتتبعها تلقائياً."], [Sheet, "Google Sheets", "كل طلبية تُسجَّل فوراً في جدولك دون نسخ يدوي."], [ClipboardList, "إدارة طلبيات سهلة", "أكّد، اشحن، وتابع التسليم من مكان واحد."]];
export default function Landing({ go }) {
  const [sales, setSales] = useState(40), [price, setPrice] = useState(5000);
  const paid = Math.max(0, sales - 10), fee = paid * price * 0.04, gross = sales * price;
  return (
    <div>
      <section className="relative overflow-hidden px-4 pb-20 pt-16 text-center">
        <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-emerald-500/20 blur-[120px]" />
        <div className="relative mx-auto max-w-3xl animate-up">
          <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1 text-sm text-amber-300">🇩🇿 صُنعت للتاجر الجزائري</span>
          <h1 className="mt-6 text-4xl font-extrabold leading-tight sm:text-6xl">أطلق متجرك بنظام <span className="bg-gradient-to-l from-amber-300 to-emerald-400 bg-clip-text text-transparent">الدفع عند الاستلام</span> في دقائق</h1>
          <p className="mx-auto mt-5 max-w-xl text-neutral-400">أنشئ متجرك، استقبل الطلبيات، وسلّمها لزبائنك في 58 ولاية عبر ربط مباشر مع شركات التوصيل.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button className="btn" onClick={() => go("dash")}><Rocket size={18} />ابدأ مجاناً</button>
            <button className="btn2" onClick={() => go("store")}>شاهد متجراً تجريبياً</button>
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-4 px-4 sm:grid-cols-2 lg:grid-cols-4">
        {feats.map(([I, t, d], i) => (
          <div key={t} className="card animate-up" style={{ animationDelay: `${i * 90}ms` }}>
            <div className="mb-3 grid h-11 w-11 place-items-center rounded-xl bg-emerald-500/15 text-emerald-400"><I size={22} /></div>
            <h3 className="font-bold">{t}</h3><p className="mt-1 text-sm text-neutral-400">{d}</p>
          </div>))}
      </section>
      <section className="mx-auto max-w-4xl px-4 py-20">
        <div className="rounded-3xl border border-emerald-400/30 bg-gradient-to-br from-emerald-500/10 to-amber-500/5 p-6 sm:p-10">
          <h2 className="text-center text-3xl font-extrabold">ابدأ مجاناً — ادفع فقط عندما تبيع</h2>
          <div className="mx-auto mt-6 grid max-w-xl gap-2 text-sm">
            {["تسجيل مجاني بدون اشتراك شهري", "أول 10 مبيعات مجانية تماماً (0% عمولة)", "بعدها 4% فقط على كل طلبية"].map((t) => <div key={t} className="flex items-center gap-2"><Check size={18} className="text-emerald-400" />{t}</div>)}
          </div>
          <div className="mt-8 grid gap-6 rounded-2xl bg-neutral-950/60 p-5 sm:grid-cols-2">
            <div className="space-y-5">
              <label className="block text-sm">عدد المبيعات: <b className="text-emerald-400">{sales}</b><input type="range" min="1" max="300" value={sales} onChange={(e) => setSales(+e.target.value)} className="mt-2 w-full accent-emerald-500" /></label>
              <label className="block text-sm">سعر المنتج: <b className="text-emerald-400">{DA(price)}</b><input type="range" min="1000" max="30000" step="500" value={price} onChange={(e) => setPrice(+e.target.value)} className="mt-2 w-full accent-emerald-500" /></label>
            </div>
            <div className="space-y-2 text-sm">
              <Row l="إجمالي المبيعات" v={DA(gross)} /><Row l="طلبيات مجانية" v={Math.min(sales, 10)} /><Row l="عمولة AZADOFY (4%)" v={DA(fee)} c="text-amber-300" />
              <div className="border-t border-white/10 pt-2"><Row l="صافي ربحك" v={DA(gross - fee)} c="text-xl font-extrabold text-emerald-400" /></div>
            </div>
          </div>
        </div>
      </section>
    </div>);
}
const Row = ({ l, v, c = "" }) => <div className="flex justify-between"><span className="text-neutral-400">{l}</span><span className={`font-bold ${c}`}>{v}</span></div>;
