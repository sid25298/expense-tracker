import React from 'react'
import Row from './Row';

const Table = ({ expenses, deleteExpense, editExpense }) => {

    if (expenses.length === 0) {
        return <p>No expenses found.</p>;
    }

    return (
        <div>
            {expenses.map((expense) => (
                <Row
                    key={expense.id}
                    expense={expense}
                    deleteExpense={deleteExpense}
                    editExpense={editExpense}
                />
            ))}
        </div>
    );
}

export default Table