import { useState } from "react";
import type { Artwork } from "../types/artwork";

interface Props {
  artworks: Artwork[];
  selectedIds: Set<number>;
  setSelectedIds: React.Dispatch<React.SetStateAction<Set<number>>>;
}

export default function SelectionOverlay({ artworks, setSelectedIds }: Props) {
  const [count, setCount] = useState("");

  const applySelection = () => {
    const target = Number(count);
    if (!target || target <= 0) return;

    setSelectedIds((prev) => {
      const updated = new Set(prev);

      // add rows from CURRENT PAGE ONLY
      if (updated.size < target) {
        for (const row of artworks) {
          if (updated.size >= target) break;
          updated.add(row.id);
        }
      }

      // remove extra rows if needed
      if (updated.size > target) {
        const ids = Array.from(updated);
        for (let i = ids.length - 1; i >= target; i--) {
          updated.delete(ids[i]);
        }
      }

      return updated;
    });
  };

  return (
    <div style={{ minWidth: 200 }}>
      <input
        type="number"
        value={count}
        onChange={(e) => setCount(e.target.value)}
        placeholder="Select N rows"
        style={{ width: "100%", marginBottom: 8 }}
      />
      <button onClick={applySelection}>Apply</button>
    </div>
  );
}
