// components/result/ResultFAQ.jsx
"use client";

import React, { useState } from "react";
import CTAButton from "@/components/common/CTAButton";

const faqs = [
  {
    q: "¿Qué es Face Yoga?",
    a: `Face Yoga es una rutina de ejercicios faciales que están científicamente comprobados que harán que tu piel luzca más joven y contrarrestan los efectos del envejecimiento. 
Con una rutina de ejercicios estratégicamente diseñada, Face Yoga hace que cualquier mujer pueda fortalecer los músculos y por lo tanto prevenir que su cara se vuelva flácida. 
Face Yoga mejora la hidratación de la piel y hace que cualquier mujer luzca más atractiva.`,
  },
  {
    q: "¿Cuáles son los principales beneficios del Face Yoga?",
    a: `Los beneficios del Face Yoga relatados por los usuarios incluyen menos arrugas, reducción de las líneas de la papada y el cuello, aspecto más joven y reducción de la ansiedad y el estrés. Ten en cuenta que los resultados individuales pueden variar.`,
  },
  {
    q: "¿Necesito algún equipo especial para hacer Face Yoga?",
    a: `No, todo lo que necesitas es un ordenador portátil o un teléfono. Al usar un dispositivo móvil, es más fácil practicar frente a un espejo para que puedas ver los movimientos.`,
  },
  {
    q: "¿Cómo accedo a mi programa?",
    a: `El acceso es a través de nuestra app. Tras completar el pago, te enviaremos por correo electrónico tu enlace de ingreso y las instrucciones para comenzar. 
Podrás entrar a la app en minutos y ver tu calendario de 28 días, las clases guiadas y tu plan personalizado. Si no ves el correo, revisa la carpeta de spam o promociones.`,
  },
  {
    q: "¿Con qué frecuencia debo practicar Face Yoga para ver resultados?",
    a: `La característica más interesante de Face Yoga es que los resultados mejoran con el tiempo. Mientras que algunas personas pueden ver resultados después de una sola práctica, la mayoría verá resultados cada vez más beneficiosos a partir de 2 semanas. 
La medición de los cambios en la estructura facial, labios y ojos se produce gradualmente, pero mejora semana tras semana.`,
  },
  {
    q: "¿Es muy difícil hacer Face Yoga?",
    a: `¡Es muy sencillo! Los ejercicios progresan de fácil a más difícil a medida que avanzas en el programa. ¡Así puedes ver lo que es correcto para ti!`,
  },
  {
    q: "No hago ejercicio. ¿Puedo hacer Face Yoga?",
    a: `¡Claro! Los ejercicios son fáciles de completar para principiantes.`,
  },
  {
    q: "¿Aparece Face Yoga en los principales medios?",
    a: `¡Sí! Puedes encontrarnos en medios de comunicación como USA Today, Business Insider, Yahoo y Fox.`,
  },
  {
    q: "¿Cómo me pongo en contacto con el servicio de asistencia?",
    a: `El soporte 24/7 está disponible **dentro de la app** mientras realizas el curso. 
Desde el menú de la app, toca “Soporte” o “Ayuda” y envíanos tu consulta; normalmente respondemos en cuestión de horas. 
También puedes escribirnos por WhatsApp si lo prefieres.`,
  },
];

export default function ResultFAQ() {
  const [open, setOpen] = useState(null);

  const toggle = (idx) => {
    setOpen((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="max-w-[820px] mx-auto px-4 py-10">
      <h2 className="text-center text-2xl md:text-3xl font-extrabold mb-6">
        Preguntas frecuentes
      </h2>

      <div className="space-y-3 max-w-[720px] mx-auto w-full">
        {faqs.map((item, idx) => {
          const isOpen = open === idx;
          return (
            <div
              key={idx}
              className="rounded-2xl bg-white border border-gray-200 shadow-sm"
            >
              <button
                onClick={() => toggle(idx)}
                className="w-full flex items-center gap-3 px-4 py-4"
              >
                <span className="flex-shrink-0 h-7 w-7 rounded-full bg-rose-100 text-[var(--color-primary)] font-bold flex items-center justify-center">
                  ?
                </span>
                <span className="text-left font-semibold text-[15px] md:text-base">
                  {item.q}
                </span>
                <span
                  className={`ml-auto inline-block transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M6 9l6 6 6-6"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-gray-700"
                    />
                  </svg>
                </span>
              </button>

              <div
                className={`px-4 pb-4 pt-0 text-gray-700 text-[15px] leading-relaxed transition-[grid-template-rows,opacity] duration-200 ease-out grid ${
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden whitespace-pre-line">
                  {item.a}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* CTA inferior */}
      <div className="mt-8">
        <CTAButton label="OBTENER MI PLAN" />
      </div>
    </section>
  );
}
