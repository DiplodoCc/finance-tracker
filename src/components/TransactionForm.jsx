import { useState } from 'react';

export default function TransactionForm({ addTransaction }) {
  const [type, setType] = useState('expense'); 
  const [category, setCategory] = useState('');
  const [amount, setAmount] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault(); 

    if (!category || !amount) return;

    addTransaction({
      id: Date.now(), 
      type,
      category,
      amount: parseFloat(amount) 
    });

    setCategory('');
    setAmount('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '20px', borderRadius: '8px' }}>
      <h3>Добавить операцию</h3>
      
      <div style={{ display: 'flex', gap: '10px' }}>
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="income">Доход</option>
          <option value="expense">Расход</option>
        </select>

        <input 
          type="text" 
          placeholder="Категория (например, Еда)" 
          value={category} 
          onChange={(e) => setCategory(e.target.value)} 
        />

        <input 
          type="number" 
          placeholder="Сумма" 
          value={amount} 
          onChange={(e) => setAmount(e.target.value)} 
        />

        <button type="submit">Добавить</button>
      </div>
    </form>
  );
}