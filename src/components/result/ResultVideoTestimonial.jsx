// components/result/ResultVideoTestimonial.jsx
"use client";

import React from "react";
import CTAButton from "@/components/common/CTAButton";

export default function ResultVideoTestimonial({
  title = (
    <>
      Esto es lo que opinan <span className="font-extrabold">nuestros usuarios</span>
    </>
  ),
  videoSrc = "/videos/testimonial-1.mp4",
  poster = "/video-testimonial-thumb.webp",
  starsSrc = "/trustpilot-5stars.svg", // o .png según tengas
  ctaLabel = "GET MY PLAN",
  onCTA,
}) {
  const handleCTA = () => {
    if (typeof onCTA === "function") onCTA();
  };

  return (
    <section className="max-w-[820px] mx-auto px-4 py-8">
      <h2 className="text-center text-2xl md:text-3xl font-bold leading-snug">
        {title}
      </h2>

      <div className="mt-5 rounded-2xl overflow-hidden shadow-lg ring-1 ring-black/5">
        <video
          src={videoSrc}
          poster={poster}
          controls
          playsInline
          className="w-full h-auto block"
        />
      </div>

      <div className="mt-5">
        <CTAButton label={ctaLabel} onClick={handleCTA} />
      </div>

      <div className="mt-5 flex justify-center">
        <img
          src={starsSrc}
          alt="Valoración 5/5"
          className="h-8 w-auto"
          loading="lazy"
        />
      </div>
    </section>
  );
}
