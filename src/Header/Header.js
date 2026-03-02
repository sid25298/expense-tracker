import React from 'react'
import AddExpenseForm from './AddExpenseForm/AddExpenseForm'

const Header = ({ addExpense, editingExpense, categories }) => {
    return (
        <div>
            <AddExpenseForm addExpense={addExpense} editingExpense={editingExpense} categories={categories} />
        </div>
    )
}

export default Header