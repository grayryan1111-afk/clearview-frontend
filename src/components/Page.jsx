import { useEffect, useState } from "react";

export default function Page({ children }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => setShow(true));
  }, []);

  return (
    <div
      style={{
        opacity: show ? 1 : 0,
        transform: show ? "translateY(0)" : "translateY(12px)",
        transition: "opacity .35s ease, transform .35s ease",
        height: "100%"
      }}
    >
      {children}
    </div>
  );
}
