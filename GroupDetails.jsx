import React, { useState } from "react";
import ExpenseForm from "./ExpenseForm";
import Settlement from "./Settlement";
import ChartView from "./ChartView";

export default function GroupDetails({ group, groups, setGroups }) {
  const [member, setMember] = useState("");

  const addMember = () => {
    if (!member) return;
    group.members.push(member);
    setGroups([...groups]);
    setMember("");
  };

  const addExpense = (expense) => {
    group.expenses.push(expense);
    setGroups([...groups]);
  };

  return (
    <div className="content">
      <h2>{group.name}</h2>

      <div className="card">
        <h4>Members</h4>
        <input
          placeholder="Add member"
          value={member}
          onChange={(e) => setMember(e.target.value)}
        />
        <button onClick={addMember}>Add</button>
        <p>{group.members.join(", ")}</p>
      </div>

      <ExpenseForm members={group.members} addExpense={addExpense} />

      <Settlement members={group.members} expenses={group.expenses} />

      <ChartView members={group.members} expenses={group.expenses} />
    </div>
  );
}
