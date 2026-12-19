import React from "react";
import { ArrowRight } from "lucide-react";
import "./RentHero.css";

const copy = {
  ro: ["Următoarea", "destinație te așteaptă.", "Alege mașina potrivită pentru călătoria ta.", "Descoperă flota"],
  ru: ["Впереди", "новые маршруты.", "Выберите автомобиль для поездки.", "Смотреть автопарк"],
  it: ["La tua prossima", "meta ti aspetta.", "Scegli l’auto giusta per il tuo viaggio.", "Scopri la flotta"],
  en: ["Your next", "destination awaits.", "Find the right car for your trip.", "Explore our fleet"],
  fr: ["Votre prochaine", "escapade vous attend.", "Choisissez la voiture idéale pour votre voyage.", "Découvrir la flotte"],
  de: ["Dein nächstes", "Ziel wartet auf dich.", "Finde das passende Auto für deine Reise.", "Flotte entdecken"],
  es: ["Tu próximo", "destino te espera.", "Elige el coche ideal para tu viaje.", "Descubre la flota"]
};

export default function HeroCarousel({ language = "it", onExplore }) {
  const lang = Object.hasOwn(copy, language) ? language : "it";
  const [first, second, description, action] = copy[lang];
  return (
    <section className="rc-coast" lang={lang} aria-labelledby="rc-title">
      <img src="/images/costa.png" alt="" className="rc-coast-photo" />
      <div className="rc-coast-copy">
        <h1 id="rc-title">{first}<br />{second}</h1>
        <p>{description}</p>
        <button type="button" onClick={onExplore}>
          {action} <ArrowRight size={21} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
