// Computes simplified settlements (who owes whom) from a list of expenses.
// Each expense: { amount, paidBy, participants: [userId], settled }
// Returns { balances: { userId: net }, transactions: [{from, to, amount}], totals }

export function computeSettlement(expenses = []) {
  const balances = {};

  const active = expenses.filter((e) => !e.settled);

  active.forEach((exp) => {
    const participants = exp.participants?.length ? exp.participants : [];
    if (participants.length === 0) return;
    const share = exp.amount / participants.length;

    balances[exp.paidBy] = (balances[exp.paidBy] || 0) + exp.amount;
    participants.forEach((p) => {
      balances[p] = (balances[p] || 0) - share;
    });
  });

  // Simplify into minimal transactions using greedy debtor/creditor matching
  const debtors = [];
  const creditors = [];
  Object.entries(balances).forEach(([id, amt]) => {
    const rounded = Math.round(amt);
    if (rounded < -1) debtors.push({ id, amt: -rounded });
    else if (rounded > 1) creditors.push({ id, amt: rounded });
  });

  debtors.sort((a, b) => b.amt - a.amt);
  creditors.sort((a, b) => b.amt - a.amt);

  const transactions = [];
  let i = 0;
  let j = 0;
  while (i < debtors.length && j < creditors.length) {
    const pay = Math.min(debtors[i].amt, creditors[j].amt);
    if (pay > 0) {
      transactions.push({ from: debtors[i].id, to: creditors[j].id, amount: Math.round(pay) });
    }
    debtors[i].amt -= pay;
    creditors[j].amt -= pay;
    if (debtors[i].amt <= 1) i++;
    if (creditors[j].amt <= 1) j++;
  }

  const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);
  const totalPaid = expenses.filter((e) => e.settled).reduce((sum, e) => sum + e.amount, 0);
  const outstanding = active.reduce((sum, e) => sum + e.amount, 0);

  // naive count of raw (unsimplified) pairwise payments for the "simplified X into Y" message
  const rawPairCount = active.reduce((sum, e) => sum + (e.participants?.length ? e.participants.length - 1 : 0), 0);

  return {
    balances,
    transactions,
    totalSpent,
    totalPaid,
    outstanding,
    rawPairCount,
  };
}
