const form = document.getElementById('transactionForm');
const descInput = document.getElementById('desc');
const amountInput = document.getElementById('amount');
const typeInput = document.getElementById('type');

const totalIncomeEl = document.getElementById('totalIncome');
const totalExpenseEl = document.getElementById('totalExpense');
const balanceEl = document.getElementById('balance');
const transactionTableBody = document.getElementById('transactionTableBody');

let transactions = [];

function updateSummary() {
  const income = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  const expense = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
  const balance = income - expense;

  totalIncomeEl.textContent = `$${income.toFixed(2)}`;
  totalExpenseEl.textContent = `$${expense.toFixed(2)}`;
  balanceEl.textContent = `$${balance.toFixed(2)}`;
}

function renderTransactions() {
  transactionTableBody.innerHTML = '';
  transactions.forEach(t => {
    const tr = document.createElement('tr');
    tr.className = t.type === 'expense' ? 'expense-row' : 'income-row';
    tr.innerHTML = `
      <td>${t.description}</td>
      <td>${t.type.charAt(0).toUpperCase() + t.type.slice(1)}</td>
      <td>$${t.amount.toFixed(2)}</td>
    `;
    transactionTableBody.appendChild(tr);
  });
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const description = descInput.value.trim();
  const amount = parseFloat(amountInput.value);
  const type = typeInput.value;

  if (!description || isNaN(amount) || amount <= 0 || !type) {
    alert('Please enter valid details.');
    return;
  }

  transactions.push({ description, amount, type });
  updateSummary();
  renderTransactions();
  form.reset();
});

// Initialize display
updateSummary();
renderTransactions();