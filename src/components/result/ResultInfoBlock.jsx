"use client";

import React from "react";
import CTAButton from "@/components/common/CTAButton";

export default function ResultInfoBlock({
  videoSrc = "/videos/face-yoga.mp4",
  poster = "/video-thumb.webp",
  onCTA,
}) {
  const handleClick = () => {
    if (typeof onCTA === "function") onCTA();
  };

  return (
    <section className="max-w-[820px] mx-auto px-4 py-6 space-y-10">
      {/* --- Press quote (FOX con logo) --- */}
      {/* Press quote (FOX con wrapper) */}
      <div className="flex items-start gap-4">
        <div className="h-16 w-16 rounded-full bg-gray-200 flex items-center justify-center shrink-0">
          <img
            src="/fox.png"
            alt="FOX"
            className="max-w-[70%] max-h-[70%] object-contain"
          />
        </div>

        <p className="text-gray-600 leading-6">
          «Elimine las arrugas, la papada, los párpados caídos y consiga un
          aspecto hasta <strong>10 años más joven</strong> sin cirugía!»
        </p>
      </div>

      {/* --- ¿Qué es Face Yoga? --- */}
      <div className="text-center space-y-4">
        <h2 className="text-2xl font-extrabold">
          ¿Qué es{" "}
          <span className="text-gray-900">
            Face <span className="font-extrabold">Yoga</span>
          </span>
          ?
        </h2>

        <p className="text-gray-700 leading-7">
          El <strong>Face Yoga</strong> es una rutina de ejercicios faciales
          que, según se ha demostrado científicamente, define la línea de la
          mandíbula, <strong>mejora la calidad de la piel</strong> y ayuda a
          reducir la flacidez y las arrugas. Con un plan bien diseñado puedes
          <strong> fortalecer los músculos faciales</strong> y conseguir un
          aspecto más firme, fresco y atractivo, sin agujas ni bisturí.
        </p>
      </div>

      {/* --- Primer ejercicio + CTA --- */}
      <div className="space-y-4">
        {/* <h3 className="text-xl font-extrabold text-center">
          Mira <span className="text-[var(--color-primary)]">tu</span> primer{" "}
          <span className="font-extrabold">ejercicio</span> de Face Yoga
        </h3>

        <div className="rounded-2xl overflow-hidden shadow-md ring-1 ring-gray-200">
          <video
            src={videoSrc}
            poster={poster}
            controls
            playsInline
            className="w-full h-auto block"
          />
        </div> */}

        <div className="pt-2">
          <CTAButton label="OBTENER MI PLAN 👉" />
        </div>
      </div>
    </section>
  );
}
