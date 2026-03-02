import React, { useState } from 'react'
import Filters from './Filters/Filters'
import Table from './Table/Table'

const TransactionList = ({ categories, expenses, deleteExpense, editExpense }) => {

    const [filterCategory, setFilterCategory] = useState("All");


    return (
        <div>
            <div>TransactionList</div>
            <Filters categories={categories} filterCategory={filterCategory} setFilterCategory={setFilterCategory} />
            <Table
                expenses={expenses.filter(exp => filterCategory === "All" || exp.category === filterCategory)}
                deleteExpense={deleteExpense}
                editExpense={editExpense} />
        </div>
    )
}

export default TransactionList