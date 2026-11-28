"use client";
import { createContext, useContext, useState, useMemo } from "react";
import { SEED } from "./data";
const Ctx = createContext();
export const useStore = () => useContext(Ctx);
export function StoreProvider({ children }) {
  const [orders, setOrders] = useState(SEED);
  const [topups, setTopups] = useState(2000);
  const addOrder = (o) => setOrders((a) => [...a, { ...o, id: a.length ? a[a.length - 1].id + 1 : 1001, status: "new", day: 6 }]);
  const setStatus = (id, s) => setOrders((a) => a.map((o) => (o.id === id ? { ...o, status: s } : o)));
  const v = useMemo(() => {
    let k = 0;
    const list = orders.map((o) => {
      if (o.status === "cancelled") return { ...o, fee: 0, free: false };
      k++;
      return k <= 10 ? { ...o, fee: 0, free: true } : { ...o, fee: o.price * 0.04, free: false };
    });
    const ok = list.filter((o) => o.status !== "cancelled");
    const c = (s) => list.filter((o) => o.status === s).length;
    const decided = list.length - c("new") - c("confirming");
    const sales = ok.reduce((s, o) => s + o.price, 0), fees = list.reduce((s, o) => s + o.fee, 0);
    const days = Array(7).fill(0); ok.forEach((o) => (days[o.day] += o.price));
    return { list, sales, fees, count: list.length, freeLeft: Math.max(0, 10 - ok.length), balance: topups - fees + 3000,
      confirmRate: decided ? Math.round(((c("shipped") + c("delivered")) / decided) * 100) : 0,
      deliveryRate: c("shipped") + c("delivered") ? Math.round((c("delivered") / (c("shipped") + c("delivered"))) * 100) : 0, days };
  }, [orders, topups]);
  return <Ctx.Provider value={{ ...v, addOrder, setStatus, topup: (n) => setTopups((t) => t + n) }}>{children}</Ctx.Provider>;
}
