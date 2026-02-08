// Get elements
const descriptionEl = document.getElementById("description");
const amountEl = document.getElementById("amount");
const typeEl = document.getElementById("type");
const addBtn = document.getElementById("addBtn");

const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");
const balanceEl = document.getElementById("balance");
const transactionList = document.getElementById("transactionList");

// Load from localStorage
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// Initial render
renderTransactions();
updateSummary();

// Add transaction
addBtn.addEventListener("click", function () {
  const description = descriptionEl.value.trim();
  const amount = Number(amountEl.value);
  const type = typeEl.value;

  if (description === "" || amount <= 0) {
    alert("Please enter valid description and amount");
    return;
  }

  const transaction = {
    id: Date.now(),
    description,
    amount,
    type
  };

  transactions.push(transaction);
  saveToLocalStorage();
  renderTransactions();
  updateSummary();

  descriptionEl.value = "";
  amountEl.value = "";
  typeEl.value = "income";
});

// Save data
function saveToLocalStorage() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

// Render all transactions
function renderTransactions() {
  transactionList.innerHTML = "";

  transactions.forEach((transaction) => {
    const li = document.createElement("li");
    li.classList.add(transaction.type);

    li.innerHTML = `
      <span>${transaction.description}</span>
      <span>₹${transaction.amount}</span>
      <button onclick="deleteTransaction(${transaction.id})">❌</button>
    `;

    transactionList.appendChild(li);
  });
}

// Delete transaction
function deleteTransaction(id) {
  transactions = transactions.filter(t => t.id !== id);
  saveToLocalStorage();
  renderTransactions();
  updateSummary();
}

// Update summary
function updateSummary() {
  let income = 0;
  let expense = 0;

  transactions.forEach((t) => {
    if (t.type === "income") {
      income += t.amount;
    } else {
      expense += t.amount;
    }
  });

  incomeEl.textContent = `₹${income}`;
  expenseEl.textContent = `₹${expense}`;
  balanceEl.textContent = `₹${income - expense}`;
}
