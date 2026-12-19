import React, { useState } from "react";
import { Car, Users, Euro, Search, ArrowRight } from "lucide-react";
import "./FleetPreview.css";

const words = {
  ro: ["Marcă","Toate","Locuri minime","Oricâte","Buget zilnic","Fără limită","Caută","Vezi toate","Mai puține","Resetează","Nicio mașină nu corespunde.","pe zi"],
  ru: ["Марка","Все","Мин. мест","Любое","Бюджет в день","Без лимита","Найти авто","Показать все","Свернуть","Сбросить","Нет подходящих машин.","в день"],
  it: ["Marca","Tutte","Posti minimi","Qualsiasi","Budget al giorno","Nessun limite","Cerca auto","Vedi tutte","Mostra meno","Azzera filtri","Nessuna auto corrisponde ai filtri.","al giorno"],
  en: ["Brand","All","Minimum seats","Any","Daily budget","No limit","Find cars","View all","Show less","Reset filters","No cars match your filters.","per day"],
  fr: ["Marque","Toutes","Places minimum","Au choix","Budget par jour","Sans limite","Rechercher","Tout voir","Voir moins","Réinitialiser","Aucun véhicule ne correspond à vos critères.","par jour"],
  de: ["Marke","Alle","Mindestsitze","Beliebig","Tagesbudget","Kein Limit","Auto suchen","Alle anzeigen","Weniger","Zurücksetzen","Keine passenden Fahrzeuge gefunden.","pro Tag"],
  es: ["Marca","Todas","Plazas mínimas","Cualquiera","Presupuesto diario","Sin límite","Buscar coches","Ver todos","Ver menos","Borrar filtros","Ningún coche coincide con los filtros.","al día"]
};

export default function FleetPreview({ vehicles, language, t, loading, error, retry, onSelect, getImageUrl }) {
  const w = words[language] || words.it;
  const [brand, setBrand] = useState("");
  const [seats, setSeats] = useState("");
  const [limit, setLimit] = useState("");
  const [all, setAll] = useState(false);
  const brands = [...new Set(vehicles.map(v => v.brand).filter(Boolean))].sort();
  const money = new Intl.NumberFormat(language, {style:"currency",currency:"EUR"});
  const matches = vehicles.filter(v =>
    (!brand || v.brand === brand) &&
    (!seats || Number(v.seats) >= Number(seats)) &&
    (!limit || (v.pricePerDay != null && Number(v.pricePerDay) <= Number(limit)))
  );
  function reset() {
    setBrand(""); setSeats(""); setLimit(""); setAll(false);
  }
  function search(event) {
    event.preventDefault();
    setAll(true);
    document.getElementById("rc-fleet-title").focus();
    document.getElementById("rc-fleet-title").scrollIntoView({block:"start"});
  }
  return (
    <section className="rf" aria-labelledby="rc-fleet-title">
      <form className="rf-bar" onSubmit={search} onChange={() => setAll(false)}>
        <label><Car aria-hidden="true"/><span>{w[0]}
          <select value={brand} onChange={e => setBrand(e.target.value)}>
            <option value="">{w[1]}</option>
            {brands.map(b => <option key={b}>{b}</option>)}
          </select></span>
        </label>
        <label><Users aria-hidden="true"/><span>{w[2]}
          <select value={seats} onChange={e => setSeats(e.target.value)}>
            <option value="">{w[3]}</option>
            {[2,4,5,7,9].map(n => <option key={n} value={n}>{n}+</option>)}
          </select></span>
        </label>
        <label><Euro aria-hidden="true"/><span>{w[4]}
          <input type="number" min="1" step="any" placeholder={w[5]} value={limit} onChange={e => setLimit(e.target.value)}/>
        </span></label>
        <button className="rf-submit" disabled={loading || error}><Search size={20}/>{w[6]}</button>
      </form>
      <div className="rf-heading">
        <h2 id="rc-fleet-title" tabIndex={-1}>{t.fleet}</h2>
        {(brand || seats || limit) && <button onClick={reset}>{w[9]}</button>}
        {matches.length > 3 && <button onClick={() => setAll(!all)}>{all ? w[8] : w[7]} ({matches.length})</button>}
      </div>
      <div aria-live="polite">
        {loading ? t.loading : error ? <p>{t.error} <button onClick={retry}>{t.retry}</button></p> :
          !vehicles.length ? t.empty : !matches.length ? w[10] :
          <div className="rf-grid">
            {matches.slice(0, all ? matches.length : 3).map(v =>
              <button key={v.id} className="rf-card" onClick={() => onSelect(v)}>
                {v.photoExternal && <img loading="lazy" src={getImageUrl(v.photoExternal)} alt=""/>}
                <strong>{v.brand} {v.model}</strong>
                <span>{v.pricePerDay != null && money.format(v.pricePerDay) + " " + w[11]}<ArrowRight size={20}/></span>
              </button>)}
          </div>}
      </div>
    </section>
  );
}
