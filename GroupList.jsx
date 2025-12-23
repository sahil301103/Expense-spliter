import React, { useState } from "react";

export default function GroupList({ groups, addGroup, setActiveGroup }) {
  const [name, setName] = useState("");

  return (
    <div className="sidebar">
      <h2>SplitWise Pro</h2>

      <input
        placeholder="New group name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button
        onClick={() => {
          addGroup(name);
          setName("");
        }}
      >
        Add Group
      </button>

      <ul>
        {groups.map((g) => (
          <li key={g.id} onClick={() => setActiveGroup(g.id)}>
            {g.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
