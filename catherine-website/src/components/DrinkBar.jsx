import { useEffect, useId, useRef, useState } from 'react';
import { reducedMotion } from './Go';

const bases = { Espresso: '#3b1a0f', 'Cold brew': '#5e2f1c', 'Energy drink': '#ff8a3a' };
const mixes = { Milk: '#f2dcc6', 'Coconut milk': '#fffaf3', 'Sparkling water': '#d9f0ee' };
const tops = { 'Cheese foam': '#ffefc4', 'Strawberry foam': '#f7a3bf', 'Brown sugar': '#6b3216', Osmanthus: '#f0b63f' };
// Every combination has its own name. The order in each list is cheese foam, strawberry foam, brown sugar, osmanthus.
const names = {
  Espresso: { Milk: ['Cloud Nine', 'The Pink One', 'Tiger Stripes', 'Golden Hour'], 'Coconut milk': ['Snorkel Break', 'Pink Sand', 'Beach Day, 8 a.m.', 'Island Sunrise'], 'Sparkling water': ['Crosstalk', 'Pop Quiz', 'Fizzy Deadline', 'Stage Lights'] },
  'Cold brew': { Milk: ['Cat Nap', 'Big Pink Bow', 'The All-Nighter', 'Moon Festival'], 'Coconut milk': ['Sea Foam', 'Coral Reef', 'Low Tide', 'Lantern Walk'], 'Sparkling water': ['Soft Focus', 'Flash On', 'Dark Mode', 'Firefly'] },
  'Energy drink': { Milk: ['Team Captain', 'Bubblegum Robot', 'Match Point', 'Victory Lap'], 'Coconut milk': ['Pool Floatie', 'Flamingo Mode', 'Skills Run', 'Island Time'], 'Sparkling water': ['Plot Twist', 'Encore', 'Final Buzzer', 'C-pop Chorus'] },
};

function Pick({ label, options, value, onChange }) {
  const id = useId();
  return <fieldset className="pick"><legend>{label}</legend>{Object.entries(options).map(([n, c]) => <label key={n}><input type="radio" name={id} checked={value === n} onChange={() => onChange(n)}/><span><i style={{ background: c }}/>{n}</span></label>)}</fieldset>;
}
export function DrinkBar() {
  const [base, setB] = useState('Espresso'), [mix, setM] = useState('Milk'), [top, setT] = useState('Cheese foam'), [ready, setReady] = useState(false);
  const canvas = useRef(null), api = useRef(null), order = useRef(null); const name = names[base][mix][Object.keys(tops).indexOf(top)];
  useEffect(() => { order.current = { base, mix, top }; api.current?.set(order.current); }, [base, mix, top]);
  // the 3D glass loads only when you scroll near it
  useEffect(() => { let gone = false; const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; io.disconnect(); import('../desk/drink').then(({ createDrink }) => { if (gone) return; api.current = createDrink(canvas.current, { reduced: reducedMotion }); api.current.set(order.current); setReady(true); }).catch(() => {}); }, { rootMargin: '500px' }); io.observe(canvas.current); return () => { gone = true; io.disconnect(); api.current?.dispose(); api.current = null; }; }, []);
  return <div className="drinkbar">
    <div className="glass3d" role="img" aria-label={`${name}: a glass of ${base.toLowerCase()} with ${mix.toLowerCase()} and ${top.toLowerCase()}`}>
      {!ready && <svg viewBox="0 0 220 300" aria-hidden="true"><path d="M52 40h116l-14 220H66z" fill={mixes[mix]}/><path d="M58 150h104l-8 110H66z" fill={bases[base]}/><path d="M52 40h116l-3 40H55z" fill={tops[top]}/></svg>}
      <canvas ref={canvas}/>
    </div>
    <div className="drink-form"><Pick label="Base" options={bases} value={base} onChange={setB}/><Pick label="Mix" options={mixes} value={mix} onChange={setM}/><Pick label="Finish" options={tops} value={top} onChange={setT}/>
      <p className="order" aria-live="polite"><b>{name}</b>{base} with {mix.toLowerCase()} and {top.toLowerCase()}. Drag the glass to spin it.</p></div>
  </div>;
}
