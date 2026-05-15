export default function Balance({ transactions }) {
  const income = transactions
    .filter(item => item.type === 'income')
    .reduce((acc, item) => acc + item.amount, 0);

  const expense = transactions
    .filter(item => item.type === 'expense')
    .reduce((acc, item) => acc + item.amount, 0);

  const balance = income - expense;

  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', background: '#f5f5f5', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
      <div>
        <h4>Общий доход</h4>
        <p style={{ color: 'green', fontSize: '20px', margin: 0 }}>+{income} руб.</p>
      </div>
      <div>
        <h4>Общий расход</h4>
        <p style={{ color: 'red', fontSize: '20px', margin: 0 }}>-{expense} руб.</p>
      </div>
      <div>
        <h4>Баланс</h4>
        <p style={{ fontSize: '24px', fontWeight: 'bold', margin: 0 }}>{balance} руб.</p>
      </div>
    </div>
  );
}