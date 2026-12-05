
import { useState } from "react";

function ExpenseForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim() || Number(amount) <= 0) {
      setError("Please enter a valid name and amount.");
      return;
    }

    onAdd({
      id: Date.now(),
      title: title.trim(),
      amount: Number(amount),
      category: category,
    });

    setTitle("");
    setAmount("");
    setCategory("Food");
    setError("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
  type="text"
  placeholder="What did you buy?"
  required
  value={title}
  onChange={(e) => setTitle(e.target.value)}
/>

      <input
  type="number"
  placeholder="Amount (₦)"
  min="0.01"
  step="0.01"
  required
  value={amount}
  onChange={(e) => setAmount(e.target.value)}
/>

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option>Food</option>
        <option>Transport</option>
        <option>Bills</option>
        <option>Other</option>
      </select>

      <button type="submit">Add Expense</button>

      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}

export default ExpenseForm;
