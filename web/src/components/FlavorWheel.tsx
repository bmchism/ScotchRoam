// Scotch flavor vocabulary + a tappable chip wheel. Used by the tasting
// guide (Learn) and the notes/review editor (quick-add flavors).
export interface FlavorGroup {
  label: string;
  color: string;
  notes: string[];
}
export const FLAVOR_GROUPS: FlavorGroup[] = [
  { label: "Caramel & Sweet", color: "#B5651D", notes: ["Caramel", "Brown Sugar", "Toffee", "Butterscotch", "Maple", "Molasses"] },
  { label: "Vanilla & Cream", color: "#D4A574", notes: ["Vanilla", "Cream", "Custard", "Marshmallow", "Honey"] },
  { label: "Oak & Wood", color: "#A66A33", notes: ["Oak", "Toasted Oak", "Cedar", "Sherry", "Tannin"] },
  { label: "Grain", color: "#C28A3D", notes: ["Malt", "Barley", "Biscuit", "Porridge", "Cereal"] },
  { label: "Spice", color: "#8B4513", notes: ["Cinnamon", "Black Pepper", "Clove", "Nutmeg", "Allspice", "Ginger"] },
  { label: "Fruit", color: "#9E3A2A", notes: ["Cherry", "Dried Fig", "Orange Peel", "Apple", "Raisin", "Stone Fruit"] },
  { label: "Nutty", color: "#897a63", notes: ["Almond", "Pecan", "Walnut", "Hazelnut", "Peanut"] },
  { label: "Peat & Smoke", color: "#5E4B3B", notes: ["Peat Smoke", "Bonfire", "Tar", "Ash", "Espresso", "Dark Chocolate"] },
  { label: "Coastal", color: "#4F6D7A", notes: ["Sea Salt", "Brine", "Seaweed", "Iodine"] },
  { label: "Floral & Herbal", color: "#7C8C5A", notes: ["Mint", "Rose", "Tea", "Eucalyptus", "Dried Herbs"] },
  { label: "Earthy", color: "#6B5D4A", notes: ["Leather", "Tobacco Leaf", "Cocoa", "Earth"] },
];

export const ALL_NOTES = FLAVOR_GROUPS.flatMap((g) => g.notes);

interface Props {
  selected: string[];
  onToggle: (note: string) => void;
}

export default function FlavorWheel({ selected, onToggle }: Props) {
  return (
    <div className="flavor-wheel">
      {FLAVOR_GROUPS.map((g) => (
        <div key={g.label} className="fg-group">
          <div className="fg-label" style={{ color: g.color }}>{g.label}</div>
          <div className="tags">
            {g.notes.map((n) => (
              <button
                key={n}
                className={`tag${selected.includes(n) ? " solid" : ""}`}
                style={selected.includes(n) ? { background: g.color } : undefined}
                onClick={() => onToggle(n)}
              >
                {n}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
