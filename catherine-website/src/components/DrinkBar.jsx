import { useId, useState } from 'react';

const bases = { Espresso: '#4b2519', 'Cold brew': '#6b3a26', 'Energy drink': '#ff9d5c' };
const mixes = { Milk: '#f8e6d8', 'Coconut milk': '#fffaf3', 'Sparkling water': '#d9f0ee' };
const tops = { 'Brown sugar': '#8a4b2a', 'Strawberry foam': '#f7a3bf', 'Osmanthus': '#f0b63f' };
const names = { 'Brown sugar': 'the all-nighter', 'Strawberry foam': 'the pink one', Osmanthus: 'the golden hour' };

function Pick({ label, options, value, onChange }) {
  const id = useId();
  return <fieldset className="pick"><legend>{label}</legend>{Object.entries(options).map(([n, c]) => <label key={n}><input type="radio" name={id} checked={value === n} onChange={() => onChange(n)}/><span><i style={{ background: c }}/>{n}</span></label>)}</fieldset>;
}
export function DrinkBar() {
  const [b, setB] = useState('Espresso'), [m, setM] = useState('Milk'), [t, setT] = useState('Strawberry foam');
  return <div className="drinkbar">
    <svg viewBox="0 0 220 300" role="img" aria-label={`A cup with ${b}, ${m}, and ${t}`}>
      <defs><clipPath id="cup"><path d="M38 62h144l-16 206a16 16 0 0 1-16 14H70a16 16 0 0 1-16-14z"/></clipPath></defs>
      <path d="M128 4l-20 190" stroke="var(--hot)" strokeWidth="11" strokeLinecap="round"/>
      <g clipPath="url(#cup)"><rect x="30" y="58" width="160" height="230" fill="var(--glass)"/>
        <rect className="pour" x="30" y="184" width="160" height="104" style={{ fill: bases[b] }}/>
        <path className="pour" d="M30 122h160v70q-40 16-80 0t-80 0z" style={{ fill: mixes[m] }}/>
        <path className="pour" d="M30 88q20-14 40 0t40 0 40 0 40 0v42q-20 12-40 0t-40 0-40 0-40 0z" style={{ fill: tops[t] }}/>
        <g fill="#fff" opacity=".45"><rect x="70" y="140" width="30" height="30" rx="7" transform="rotate(14 85 155)"/><rect x="114" y="150" width="28" height="28" rx="7" transform="rotate(-18 128 164)"/></g>
      </g>
      <path d="M38 62h144l-16 206a16 16 0 0 1-16 14H70a16 16 0 0 1-16-14z" fill="none" stroke="var(--ink)" strokeWidth="5" strokeLinejoin="round"/>
    </svg>
    <div className="drink-form"><Pick label="Base" options={bases} value={b} onChange={setB}/><Pick label="Mix" options={mixes} value={m} onChange={setM}/><Pick label="Finish" options={tops} value={t} onChange={setT}/>
      <p className="order" aria-live="polite">Order up: {b.toLowerCase()} with {m.toLowerCase()} and {t.toLowerCase()}. Call it {names[t]}.</p></div>
  </div>;
}
