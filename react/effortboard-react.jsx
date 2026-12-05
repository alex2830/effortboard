/* EffortBoard — React sketch: scenarios as state, totals derived, the
   comparison computed from the same numbers the cards show. Pair with
   components/effortboard.css. */
import React, { useMemo, useState } from "react";

const fmt = (n) => Math.round(n).toLocaleString("en-US");

export function EffortBoard({ initialScenarios }) {
  const [scenarios, setScenarios] = useState(initialScenarios);
  const totals = useMemo(
    () => scenarios.map((s) => s.rows.reduce((t, r) => t + r.stores * r.hours, 0)),
    [scenarios]
  );
  const max = Math.max(...totals, 1), min = Math.min(...totals);

  function edit(si, ri, field) {
    return (e) => {
      const v = parseFloat(e.target.value) || 0;
      setScenarios((prev) => prev.map((s, i) =>
        i !== si ? s : { ...s, rows: s.rows.map((r, j) => (j === ri ? { ...r, [field]: v } : r)) }));
    };
  }

  return (
    <div>
      <div className="eb-grid">
        {scenarios.map((s, si) => (
          <div className={`eb-card${totals[si] === min ? " best" : ""}`} key={s.name}>
            <header><h3>{s.name}</h3><span className="tag">{s.tag}</span></header>
            <div className="eb-table-wrap"><table className="eb-table"><tbody>
              {s.rows.map((r, ri) => (
                <tr key={r.activity}>
                  <td>{r.activity}</td>
                  <td className="num"><input type="number" value={r.stores} onChange={edit(si, ri, "stores")} /></td>
                  <td className="num"><input type="number" value={r.hours} onChange={edit(si, ri, "hours")} /></td>
                  <td className="num">{fmt(r.stores * r.hours)}</td>
                </tr>
              ))}
            </tbody></table></div>
            <div className="eb-total"><span>Total effort</span><span>{fmt(totals[si])} hrs</span></div>
          </div>
        ))}
      </div>
      <div className="eb-compare">
        <h3>Comparison — total hours by method</h3>
        {scenarios.map((s, si) => (
          <div className={`eb-bar-row${totals[si] === min ? " best" : ""}`} key={s.name}>
            <span>{s.name}</span>
            <div className="eb-bar"><i style={{ width: (totals[si] / max) * 100 + "%" }} /></div>
            <span className="val">{fmt(totals[si])} hrs</span>
          </div>
        ))}
      </div>
    </div>
  );
}
