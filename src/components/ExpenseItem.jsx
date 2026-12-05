
function ExpenseItem({ expense, onDelete }) {
  return (
    <div className="expense-item">
      <div>
        <h3>{expense.title}</h3>
        <p>{expense.category}</p>
      </div>

      <div>
        <strong>₦{expense.amount.toLocaleString()}</strong>

        <button
          onClick={() => {
            const confirmDelete = window.confirm(
              "Are you sure you want to delete this expense?"
            );

            if (confirmDelete) {
              onDelete(expense.id);
            }
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default ExpenseItem;
