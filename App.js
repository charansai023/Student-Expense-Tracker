import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [form, setForm] = useState({
    amount: "",
    category: "",
    note: ""
  });

  const API = "http://localhost:5000/expenses";

  // Fetch expenses
  const fetchExpenses = async () => {
    const res = await axios.get(API);
    setExpenses(res.data);
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  // Add expense
  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post(API, form);
    setForm({ amount: "", category: "", note: "" });
    fetchExpenses();
  };

  // Delete expense
  const deleteExpense = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchExpenses();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Student Expense Tracker</h1>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Amount"
          value={form.amount}
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
        />
        <input
          placeholder="Category"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        />
        <input
          placeholder="Note"
          value={form.note}
          onChange={(e) => setForm({ ...form, note: e.target.value })}
        />
        <button type="submit">Add</button>
      </form>

      <h2>Expenses</h2>

      {expenses.map((exp) => (
        <div key={exp._id}>
          <p>
            ₹{exp.amount} - {exp.category} ({exp.note})
          </p>
          <button onClick={() => deleteExpense(exp._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default App;
