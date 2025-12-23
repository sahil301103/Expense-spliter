export default function Settlement({ members, expenses }) {
  const balances = {};

  members.forEach((m) => (balances[m] = 0));

  expenses.forEach((e) => {
    const share = e.amount / members.length;
    members.forEach((m) => (balances[m] -= share));
    balances[e.paidBy] += e.amount;
  });

  return (
    <div className="card">
      <h4>Settlement</h4>
      {Object.entries(balances).map(([m, b]) => (
        <p key={m}>
          {m}: {b > 0 ? `Gets ₹${b}` : `Owes ₹${Math.abs(b)}`}
        </p>
      ))}
    </div>
  );
}
