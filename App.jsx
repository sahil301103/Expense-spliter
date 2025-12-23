import React, { useEffect, useState } from "react";
import "./App.css";
import GroupList from "./components/GroupList";
import GroupDetails from "./components/GroupDetails";

export default function App() {
  const [groups, setGroups] = useState([]);
  const [activeGroup, setActiveGroup] = useState(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("splitwise"));
    if (data) setGroups(data);
  }, []);

  useEffect(() => {
    localStorage.setItem("splitwise", JSON.stringify(groups));
  }, [groups]);

  const addGroup = (name) => {
    setGroups([
      ...groups,
      { id: Date.now(), name, members: [], expenses: [] },
    ]);
  };

  return (
    <div className="app">
      <GroupList
        groups={groups}
        addGroup={addGroup}
        setActiveGroup={setActiveGroup}
      />
      {activeGroup && (
        <GroupDetails
          group={groups.find((g) => g.id === activeGroup)}
          groups={groups}
          setGroups={setGroups}
        />
      )}
    </div>
  );
}
