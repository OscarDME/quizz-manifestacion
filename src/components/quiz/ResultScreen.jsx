// components/result/ResultScreen.jsx
"use client";

import { quizContent } from "../../data/quizContent";
import ResultScreenHero from "../result/ResultScreenHero";
import ResultScreenWhatYouGet from "../result/ResultScreenWhatYouGet";
import ResultBenefitsSection from "../result/ResultBenefitsSection";
import ResultSuccessStories from "../result/ResultSuccessStories";
import ResultFinalOffer from "../result/ResultFinalOffer";

export function ResultScreen() {
  const { hero, whatYouGet, benefits, successStories, finalSection } =
    quizContent.result || {};

  return (
    <div className="min-h-screen w-full bg-white">
      <div className="px-2 py-8 md:py-10">
        {/* 🟣 Paso 1: Hero + precio + CTA */}
        <ResultScreenHero hero={hero} />
        <ResultScreenWhatYouGet data={whatYouGet} />
        <ResultBenefitsSection title={benefits.title} items={benefits.items} />
        <ResultSuccessStories stories={successStories} />
        <ResultFinalOffer data={finalSection} />{" "}
        {/* 👈 aquí va la última sección */}
      </div>
    </div>
  );
}
