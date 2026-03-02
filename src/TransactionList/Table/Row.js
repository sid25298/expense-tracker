import React from "react";

function ExpenseItem({ expense, deleteExpense, editExpense }) {
    return (
        <div className="expense-item">
            <div>
                <h4>{expense.title}</h4>
                <p>{expense.description}</p>
                <small>{expense.category}</small>
            </div>
            <div>
                <h4>${expense.amount}</h4>
                <button onClick={() => editExpense(expense)}>Edit</button>
                <button className="delete" onClick={() => deleteExpense(expense.id)}>
                    Delete
                </button>
            </div>
        </div>
    );
}

export default ExpenseItem;