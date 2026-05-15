export default function TransactionList({ transactions }) {
  return (
    <div>
      <h3>История операций</h3>
      
      {transactions.length === 0 ? (
        <p>Операций пока нет.</p>
      ) : (
        <ul style={{ listStyleType: 'none', padding: 0 }}>
          {transactions.map((t) => (
            <li key={t.id} style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              borderBottom: '1px solid #ddd', 
              padding: '10px 0' 
            }}>
              <span>
                <strong>{t.category}</strong> <br/> 
                <small style={{ color: 'gray' }}>
                  {t.type === 'income' ? 'Доход' : 'Расход'}
                </small>
              </span>
              <span style={{ 
                color: t.type === 'income' ? 'green' : 'red',
                fontWeight: 'bold'
              }}>
                {t.type === 'income' ? '+' : '-'}{t.amount} руб.
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}