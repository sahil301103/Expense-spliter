import React, { useState } from "react";

export default function ExpenseForm({ members, addExpense }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [paidBy, setPaidBy] = useState("");

  const submit = () => {
    if (!title || !amount || !paidBy) return;

    addExpense({
      id: Date.now(),
      title,
      amount: Number(amount),
      paidBy,
    });

    setTitle("");
    setAmount("");
  };

  return (
    <div className="card">
      <h4>Add Expense</h4>
      <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
      <input type="number" placeholder="Amount" value={amount} onChange={(e) => setAmount(e.target.value)} />
      <select onChange={(e) => setPaidBy(e.target.value)}>
        <option>Select payer</option>
        {members.map((m) => (
          <option key={m}>{m}</option>
        ))}
      </select>
      <button onClick={submit}>Add Expense</button>
    </div>
  );
}
