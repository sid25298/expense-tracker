import { useEffect, useState } from 'react';
import './App.css';
import Header from './Header/Header';
import TransactionList from './TransactionList/TransactionList';

function App() {

  const categories = ["Food", "Transport", "Entertainment", "Utilities", "Other"];

  const [expenses, setExpenses] = useState([]);
  const [editingExpense, setEditingExpense] = useState(null);

  useEffect(() => {
    const savedExpenses = JSON.parse(localStorage.getItem("expenses"));
    if (savedExpenses) {
      setExpenses(savedExpenses);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (expense) => {
    if (editingExpense) {
      setExpenses(
        expenses.map((item) =>
          item.id === editingExpense.id ? expense : item
        )
      );
      setEditingExpense(null);
    } else {
      setExpenses([...expenses, { ...expense, id: Date.now() }]);
    }
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((expense) => expense.id !== id));
  };

  const editExpense = (expense) => {
    setEditingExpense(expense);
  };


  return (
    <div className="App">
      <h1>Expense Tracker</h1>
      <Header
        addExpense={addExpense}
        editingExpense={editingExpense}
        categories={categories} />
      <TransactionList
        categories={categories}
        deleteExpense={deleteExpense}
        editExpense={editExpense}
        expenses={expenses}
      />
    </div>
  );
}

export default App;
