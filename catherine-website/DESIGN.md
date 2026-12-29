# Design
Catherine's desk: the homepage is a pink 3D desk (three.js, `src/desk/`) seen through a digital camera. Picking an object zooms in, frames it with focus brackets, and opens a short card that links to a full page. The lamp switches the site between day and night.

- Colors: blush, hot pink, plum, with an orange camera date stamp for dates only.
- Type: Bagel Fat One for headings, Onest for reading, DotGothic16 for date stamps.
- Every object also has a button under the desk, and every page is in the top menu. `/everything` shows the whole résumé on one page.
- If 3D can't load, a still picture of the desk appears. Reduced-motion settings turn off zooms and transitions.

## Where to edit
- Résumé text: `src/resumeData.js`
- Buttons and links: `src/evidenceLinks.js`
- What each desk object says: `src/desk/hotspots.js`
- About me: `src/pages/pages.jsx`
