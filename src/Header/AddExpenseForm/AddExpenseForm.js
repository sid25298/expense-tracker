import React, { useEffect, useState } from 'react'

const AddExpenseForm = ({ addExpense, editingExpense, categories }) => {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState(categories[0]);
    const [amount, setAmount] = useState("");
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (editingExpense) {
            setTitle(editingExpense.title);
            setDescription(editingExpense.description);
            setCategory(editingExpense.category);
            setAmount(editingExpense.amount);
        }
    }, [editingExpense]);

    const validate = () => {
        let newErrors = {};

        if (!title.trim()) {
            newErrors.title = "Title is required";
        }

        if (!amount) {
            newErrors.amount = "Amount is required";
        } else if (!Number.isInteger(Number(amount))) {
            newErrors.amount = "Amount must be an integer";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = () => {

        if (!validate()) return;

        addExpense({
            id: editingExpense ? editingExpense.id : null,
            title,
            description,
            category,
            amount,
        });

        setTitle("");
        setDescription("");
        setCategory(categories[0]);
        setAmount("");
        setErrors({});
    };

    return (
        <div className="form">
            <input
                type="text"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />
            {errors.title && <p className="error">{errors.title}</p>}

            <textarea
                placeholder="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
            />

            <select value={category} onChange={(e) => setCategory(e.target.value)}>
                {categories.map((cat, index) => (
                    <option key={index} value={cat}>
                        {cat}
                    </option>
                ))}
            </select>

            <input
                type="number"
                placeholder="Amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
            />
            {errors.amount && <p className="error">{errors.amount}</p>}

            <button type="button" onClick={handleSubmit}>
                {editingExpense ? "Update Expense" : "Add Expense"}
            </button>
        </div>
    );
}

export default AddExpenseForm