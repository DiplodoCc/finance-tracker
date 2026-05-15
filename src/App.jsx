import { useState, useEffect } from 'react';
import TransactionForm from './components/TransactionForm';
import Balance from './components/Balance';
import TransactionList from './components/TransactionList';

export default function App() {
  const [transactions, setTransactions] = useState(() => {
    const savedData = localStorage.getItem('finance-data');
    return savedData ? JSON.parse(savedData) : [];
  });

  useEffect(() => {
    localStorage.setItem('finance-data', JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (newTransaction) => {
    setTransactions([newTransaction, ...transactions]);
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px', fontFamily: 'Arial' }}>
      <h1 style={{ textAlign: 'center' }}>Мой кошелёк</h1>
      
      <Balance transactions={transactions} />
      <TransactionForm addTransaction={addTransaction} />
      <TransactionList transactions={transactions} />
    </div>
  );
}