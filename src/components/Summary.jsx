
function Summary({ expenses }) {
  const total = expenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );

  return (
    <div className="summary">
      <h2>Total Expenses</h2>
      <h1>₦{total.toLocaleString()}</h1>
      <p>Number of expenses: {expenses.length}</p>
    </div>
  );
}

export default Summary;
