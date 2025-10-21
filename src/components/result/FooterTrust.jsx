"use client";

export default function FooterTrust({ line1, policies = [] }) {
  return (
    <footer className="text-center text-[12px] md:text-sm text-gray-600">
      <p>{line1 || "Pago seguro vía ClickBank · Acceso inmediato · Soporte al cliente"}</p>
      {policies?.length > 0 && <p className="mt-1">{policies.join(" · ")}</p>}
    </footer>
  );
}
