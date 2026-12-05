
import { useState, useEffect } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import Summary from "./components/Summary";
import "./index.css";

const sampleExpenses = [
  {
    id: 1,
    title: "Bread",
    amount: 1500,
    category: "Food",
  },
  {
    id: 2,
    title: "Bus fare",
    amount: 800,
    category: "Transport",
  },
];

function loadExpenses() {
  try {
    const savedExpenses = localStorage.getItem("expenses");

    return savedExpenses
      ? JSON.parse(savedExpenses)
      : sampleExpenses;
  } catch (error) {
    console.error("Could not load expenses:", error);
    return sampleExpenses;
  }
}

function App() {
  const [expenses, setExpenses] = useState(() => loadExpenses());
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  function addExpense(newExpense) {
    setExpenses([...expenses, newExpense]);
  }

  function deleteExpense(id) {
    setExpenses(expenses.filter((expense) => expense.id !== id));
  }

  const filteredExpenses =
    filter === "All"
      ? expenses
      : expenses.filter((expense) => expense.category === filter);

  return (
    <div className="app-container">
      <header>
        <h1>💰 Pocket Expense Tracker</h1>
        <p>Track where your money goes!</p>
      </header>

      <ExpenseForm onAdd={addExpense} />

      <Summary expenses={filteredExpenses} />

      <div className="filter-section">
        <label htmlFor="category-filter">Filter by category:</label>

        <select
          id="category-filter"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option>All</option>
          <option>Food</option>
          <option>Transport</option>
          <option>Bills</option>
          <option>Other</option>
        </select>
      </div>

      <ExpenseList
        expenses={filteredExpenses}
        onDelete={deleteExpense}
      />
    </div>
  );
}

export default App;
