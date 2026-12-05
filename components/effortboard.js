/* EffortBoard — live totals + comparison.
   Each scenario card holds activity rows (stores × hours-per-store, editable).
   Totals and the comparison bars recompute on every keystroke: an estimate
   you cannot interrogate is just a number someone made up. */
(function (global) {
  function fmt(n) { return Math.round(n).toLocaleString("en-US"); }

  function EffortBoard(root) {
    const cards = [...root.querySelectorAll(".eb-card")];
    const bars = [...root.querySelectorAll(".eb-bar-row")];

    function cardTotal(card) {
      let t = 0;
      card.querySelectorAll("tbody tr").forEach((tr) => {
        const stores = parseFloat(tr.querySelector("[data-stores]").value) || 0;
        const hours = parseFloat(tr.querySelector("[data-hours]").value) || 0;
        const cell = tr.querySelector("[data-line-total]");
        const lt = stores * hours;
        if (cell) cell.textContent = fmt(lt);
        t += lt;
      });
      return t;
    }

    function render() {
      const totals = cards.map(cardTotal);
      cards.forEach((c, i) => {
        c.querySelector("[data-total]").textContent = fmt(totals[i]);
      });
      const max = Math.max(...totals, 1);
      const min = Math.min(...totals);
      bars.forEach((row, i) => {
        row.querySelector(".eb-bar i").style.width = (totals[i] / max) * 100 + "%";
        const v = row.querySelector(".val");
        const delta = totals[i] - totals[0];
        v.innerHTML = fmt(totals[i]) + " hrs" +
          (i === 0 ? "" : `<small>${delta <= 0 ? "▼ saves" : "▲ costs"} ${fmt(Math.abs(delta))} vs Index</small>`);
        row.classList.toggle("best", totals[i] === min);
      });
      cards.forEach((c, i) => c.classList.toggle("best", totals[i] === min));
    }

    root.addEventListener("input", render);
    render();
  }
  global.EffortBoard = { EffortBoard };
})(window);
