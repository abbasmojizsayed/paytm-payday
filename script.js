const formatRupees = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

function showPage(page) {
  document.querySelectorAll("[data-view]").forEach((section) => {
    section.hidden = section.dataset.view !== page;
  });
  document.querySelectorAll(".nav-page").forEach((button) => {
    button.classList.toggle("active", button.dataset.page === page);
  });
  history.replaceState(null, "", `#${page}`);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-page]").forEach((button) => {
  button.addEventListener("click", () => showPage(button.dataset.page));
});

const initialPage = location.hash.slice(1);
if (["overview", "planner", "payments", "protection"].includes(initialPage)) {
  showPage(initialPage);
}

const budgetInput = document.querySelector("#budget");
const fixedAmount = document.querySelector("#fixedAmount");
const dailyAmount = document.querySelector("#dailyAmount");
const wealthAmount = document.querySelector("#wealthAmount");
const unusedAmount = document.querySelector("#unusedAmount");

function updateMarketingAllocation() {
  const budget = Math.max(0, Number(budgetInput.value) || 0);
  if (fixedAmount) fixedAmount.textContent = formatRupees(budget * 0.55);
  if (dailyAmount) dailyAmount.textContent = formatRupees(budget * 0.20);
  if (wealthAmount) wealthAmount.textContent = formatRupees(budget * 0.25);
  if (unusedAmount) unusedAmount.textContent = formatRupees(budget * 0.20);
}

if (budgetInput) {
  budgetInput.addEventListener("input", updateMarketingAllocation);
  updateMarketingAllocation();
}

const plannerBudget = document.querySelector("#plannerBudget");
const plannerRange = document.querySelector("#plannerRange");
const rangeValue = document.querySelector("#rangeValue");
const fixedInput = document.querySelector("#fixedInput");
const dailyInput = document.querySelector("#dailyInput");
const wealthInput = document.querySelector("#wealthInput");
const allocationStatus = document.querySelector("#allocationStatus");
const monthInput = document.querySelector("#planMonth");

if (monthInput) {
  monthInput.value = new Date().toISOString().slice(0, 7);
}

function updatePlanner() {
  const budget = Math.max(0, Number(plannerBudget.value) || 0);
  const fixed = Number(fixedInput.value);
  const daily = Number(dailyInput.value);
  const wealth = Number(wealthInput.value);
  const total = fixed + daily + wealth;

  plannerRange.value = String(Math.min(100000, Math.max(10000, budget)));
  rangeValue.textContent = formatRupees(budget);
  document.querySelector("#plannerFixed").textContent = formatRupees(budget * fixed / 100);
  document.querySelector("#plannerDaily").textContent = formatRupees(budget * daily / 100);
  document.querySelector("#plannerWealth").textContent = formatRupees(budget * wealth / 100);

  const unused = budget * daily / 100;
  document.querySelector("#sweepReduction").textContent = formatRupees(unused * 0.5);
  document.querySelector("#coreSavings").textContent = formatRupees(unused * 0.5);
  document.querySelector("#unusedReserve").textContent = formatRupees(unused);
  allocationStatus.textContent = `Allocation totals ${total}%`;
  allocationStatus.classList.toggle("error", total !== 100);

  const recommendation = budget >= 25000 && budget <= 40000
    ? "Healthy sweep range"
    : budget < 25000
      ? "Consider a slightly larger reserve"
      : "Review idle cash allocation";
  document.querySelector("#recommendation").textContent = recommendation;

  if (budgetInput) budgetInput.value = budget;
  updateMarketingAllocation();
}

if (plannerBudget) {
  plannerBudget.addEventListener("input", updatePlanner);
  plannerRange.addEventListener("input", () => {
    plannerBudget.value = plannerRange.value;
    updatePlanner();
  });
  [fixedInput, dailyInput, wealthInput].forEach((input) => input.addEventListener("input", updatePlanner));
  document.querySelector("#resetAllocation").addEventListener("click", () => {
    fixedInput.value = 55;
    dailyInput.value = 20;
    wealthInput.value = 25;
    updatePlanner();
  });
  updatePlanner();
}

const payments = [
  { name: "House rent", date: "28 Dec", tranche: "Fixed obligations", amount: 12000, status: "Scheduled" },
  { name: "Electricity bill", date: "30 Dec", tranche: "Fixed obligations", amount: 2450, status: "Scheduled" },
  { name: "Index SIP", date: "02 Jan", tranche: "Wealth protection", amount: 3000, status: "Scheduled" },
  { name: "Mobile recharge", date: "04 Jan", tranche: "Daily reserve", amount: 1000, status: "Scheduled" },
];

function renderPayments() {
  const rows = document.querySelector("#paymentRows");
  if (!rows) return;
  rows.innerHTML = payments.map((payment) => `
    <div class="payment-row">
      <div><strong>${payment.name}</strong><br><span>${payment.date}</span></div>
      <span class="payment-status">${payment.status}</span>
      <span>${payment.tranche}</span>
      <strong>${formatRupees(payment.amount)}</strong>
    </div>
  `).join("");
  document.querySelector("#dueCount").textContent = payments.length;
  document.querySelector("#scheduledAmount").textContent = formatRupees(
    payments.reduce((total, payment) => total + payment.amount, 0)
  );
}

const openPaymentForm = document.querySelector("#openPaymentForm");
const paymentForm = document.querySelector("#paymentForm");
if (openPaymentForm) {
  openPaymentForm.addEventListener("click", () => {
    paymentForm.hidden = !paymentForm.hidden;
  });
  paymentForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const dateValue = document.querySelector("#paymentDate").value;
    const date = dateValue ? new Date(`${dateValue}T00:00:00`).toLocaleDateString("en-IN", { day: "2-digit", month: "short" }) : "Scheduled";
    payments.unshift({
      name: document.querySelector("#paymentName").value,
      date,
      tranche: document.querySelector("#paymentTranche").value,
      amount: Number(document.querySelector("#paymentAmount").value),
      status: "Scheduled",
    });
    paymentForm.reset();
    paymentForm.hidden = true;
    renderPayments();
  });
  renderPayments();
}

function updateProtection() {
  const toggles = ["maydayToggle", "qrToggle", "authToggle"].map((id) => document.querySelector(`#${id}`));
  const activeCount = toggles.filter((toggle) => toggle.classList.contains("on")).length;
  const lockBadge = document.querySelector("#lockBadge");
  const riskPosture = document.querySelector("#riskPosture");
  const riskMeter = document.querySelector("#riskMeter");
  const riskText = document.querySelector("#riskText");
  const protectedMode = activeCount >= 2;

  lockBadge.textContent = protectedMode ? "Lock active" : "Review protection";
  lockBadge.classList.toggle("off", !protectedMode);
  riskPosture.textContent = protectedMode ? "Protected" : "At risk";
  riskPosture.style.color = protectedMode ? "#56b98b" : "#d66b55";
  riskMeter.style.width = `${activeCount * 33.333}%`;
  riskMeter.style.background = protectedMode ? "#56b98b" : "#d66b55";
  riskText.textContent = activeCount === 3
    ? "All recommended safeguards are active."
    : `${3 - activeCount} recommended safeguard${activeCount === 2 ? "" : "s"} need review.`;
}

["maydayToggle", "qrToggle", "authToggle"].forEach((id) => {
  const toggle = document.querySelector(`#${id}`);
  if (!toggle) return;
  toggle.addEventListener("click", () => {
    toggle.classList.toggle("on");
    toggle.setAttribute("aria-checked", toggle.classList.contains("on").toString());
    updateProtection();
  });
  updateProtection();
});
