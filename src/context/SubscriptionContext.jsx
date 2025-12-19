import { createContext, useContext, useState } from "react";

const SubscriptionContext = createContext();

const PLANS = {
  starter: {
    rope: false,
    ai: false,
    weather: false,
    pdf: false,
    building: false,
    pricing: true
  },
  pro: {
    rope: true,
    ai: true,
    weather: true,
    pdf: true,
    building: true,
    pricing: true
  },
  commercial: {
    rope: true,
    ai: true,
    weather: true,
    pdf: true,
    building: true,
    pricing: true,
    commercial: true
  }
};

export function SubscriptionProvider({ children }) {
  const [plan, setPlan] = useState(
    localStorage.getItem("plan") || "starter"
  );

  function setPlanLocal(p) {
    localStorage.setItem("plan", p);
    setPlan(p);
  }

  function has(feature) {
    return Boolean(PLANS[plan]?.[feature]);
  }

  return (
    <SubscriptionContext.Provider
      value={{ plan, has, setPlanLocal }}
    >
      {children}
    </SubscriptionContext.Provider>
  );
}

export function useSubscription() {
  return useContext(SubscriptionContext);
}
