"use client";
import { useState } from "react";
import { StoreProvider } from "@/lib/store";
import Logo from "@/components/Logo";
import Landing from "@/components/Landing";
import Dashboard from "@/components/Dashboard";
import Storefront from "@/components/Storefront";
import { LayoutDashboard, Store, Home as H } from "lucide-react";
const tabs = [["landing", "الرئيسية", H], ["dash", "لوحة التحكم", LayoutDashboard], ["store", "معاينة المتجر", Store]];
export default function Page() {
  const [v, setV] = useState("landing");
  return (
    <StoreProvider>
      <header className="sticky top-0 z-40 border-b border-white/10 bg-neutral-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <Logo />
          <nav className="flex gap-1 rounded-xl bg-white/5 p-1">
            {tabs.map(([k, l, I]) => (
              <button key={k} onClick={() => setV(k)} className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm transition ${v === k ? "bg-emerald-500 font-bold text-neutral-950" : "text-neutral-300 hover:bg-white/10"}`}>
                <I size={16} /><span className="hidden sm:inline">{l}</span>
              </button>))}
          </nav>
        </div>
      </header>
      <main key={v} className="animate-up">
        {v === "landing" && <Landing go={setV} />}
        {v === "dash" && <Dashboard />}
        {v === "store" && <Storefront />}
      </main>
    </StoreProvider>
  );
}
