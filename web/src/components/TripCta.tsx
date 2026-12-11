// Links from a tasting to the matching ready-made trips on roamthrough.com.
// Slugs are defined in the Roam app (scripts/spirit_trips.py and its templates).
const TRIPS = [
  { slug: "scotch-whisky-trail-7", name: "Edinburgh, Speyside and Islay", detail: "7 days in Scotland" },
  { slug: "scotland-highlands-7", name: "The Highlands and Skye", detail: "7 days in Scotland" },
];

export default function TripCta() {
  return (
    <aside className="card trip-cta" aria-label="See where Scotch is made">
      <h2>See where Scotch is made</h2>
      <p className="muted">Free day-by-day plans on Roam Through. Opens in a new tab.</p>
      {TRIPS.map((t) => (
        <a key={t.slug} className="btn block" href={`https://www.roamthrough.com/explore/${t.slug}?utm_source=scotchroam`} target="_blank" rel="noopener">
          {t.name}<small>{t.detail}</small>
        </a>
      ))}
    </aside>
  );
}
