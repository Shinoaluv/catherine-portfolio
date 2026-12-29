import { useSearchParams } from 'react-router-dom';

// Links from the desk look like /projects?open=restaurant-study. The entry you clicked moves to the top of the page.
export function useOpened(items) {
  const [q] = useSearchParams(); const id = q.get('open'); const hit = items.find(i => i.id === id);
  return hit ? [[hit, ...items.filter(i => i !== hit)], id] : [items, null];
}
