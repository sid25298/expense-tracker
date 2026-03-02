import React from "react";

function Filters({ categories, filterCategory, setFilterCategory }) {
    return (
        <div className="filter">
            <label>Filter by Category: </label>
            <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
            >
                <option value="All">All</option>
                {categories.map((cat, index) => (
                    <option key={index} value={cat}>
                        {cat}
                    </option>
                ))}
            </select>
        </div>
    );
}

export default Filters;