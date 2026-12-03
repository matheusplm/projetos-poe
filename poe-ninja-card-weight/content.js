const ADDED_CLASS = "poe-weight-injected";

async function getWeights() {
  const url = chrome.runtime.getURL("weights.json");
  const res = await fetch(url);
  return await res.json();
}

function getCardNameFromRow(row) {
  const td = row.querySelector("td:first-child");
  if (!td) return null;
  const el = td.querySelector("a, span");
  return el ? el.textContent.trim() : td.textContent.trim();
}

async function injectWeightColumn() {
  const table = document.querySelector("table");
  if (!table) return;

  const weights = await getWeights();

  // Header
  const thead = table.querySelector("thead tr");
  if (thead && !thead.querySelector(`.${ADDED_CLASS}`)) {
    const th = document.createElement("th");
    th.textContent = "Weight (3.30)";
    th.className = ADDED_CLASS;
    th.style.cssText = `
      color: #c8922a;
      font-weight: 600;
      padding: 8px 12px;
      white-space: nowrap;
      text-align: left;
    `;
    thead.appendChild(th);
  }

  // Células
  const rows = table.querySelectorAll("tbody tr");
  rows.forEach((row) => {
    if (row.querySelector(`.${ADDED_CLASS}`)) return;

    const cardName = getCardNameFromRow(row);
    const weight = cardName ? (weights[cardName] ?? "—") : "—";

    const td = document.createElement("td");
    td.textContent = typeof weight === "number" ? weight.toLocaleString() : weight;
    td.className = ADDED_CLASS;
    td.style.cssText = `
      color: ${typeof weight === "number" ? "#e8b84b" : "#666"};
      padding: 8px 12px;
      font-size: 14px;
    `;
    row.appendChild(td);
  });
}

injectWeightColumn();

const observer = new MutationObserver(() => {
  injectWeightColumn();
});

observer.observe(document.body, { childList: true, subtree: true });
