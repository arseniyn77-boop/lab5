import React, { useState } from 'react';

const getToday = () => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return today;
};

const isOverdue = (dateString) => {
  const deadline = new Date(dateString);
  return deadline < getToday();
};

const isThisWeek = (dateString) => {
  const date = new Date(dateString);
  const today = getToday();

  const day = today.getDay();
  const diffToMonday = today.getDate() - day + (day === 0 ? -6 : 1);
  
  const startOfWeek = new Date(today.setDate(diffToMonday));
  startOfWeek.setHours(0, 0, 0, 0);
  
  const endOfWeek = new Date(startOfWeek);
  endOfWeek.setDate(startOfWeek.getDate() + 6);
  endOfWeek.setHours(23, 59, 59, 999);

  return date >= startOfWeek && date <= endOfWeek;
};

function App() {
  const [tasks, setTasks] = useState([]);
  const [name, setName] = useState('');
  const [deadline, setDeadline] = useState('');
  const [filter, setFilter] = useState('all'); 


  const handleAddTask = (e) => {
    e.preventDefault();
    if (!name.trim() || !deadline) return;

    const newTask = {
      id: Date.now(),
      name: name.trim(),
      deadline: deadline,
    };

    setTasks([...tasks, newTask]);
    setName('');
    setDeadline('');
  };

  // Фильтрация
  let filteredTasks = tasks;
  if (filter === 'week') {
    filteredTasks = tasks.filter(task => isThisWeek(task.deadline));
  } else if (filter === 'overdue') {
    filteredTasks = tasks.filter(task => isOverdue(task.deadline));
  }

  // Сортировка по дате 
  filteredTasks.sort((a, b) => new Date(a.deadline) - new Date(b.deadline));

  const currentDate = new Date().toLocaleDateString('ru-RU', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', padding: '20px', fontFamily: 'system-ui, sans-serif' }}>
      <h2>Отслеживание дедлайнов</h2>
      <p style={{ color: '#555', fontWeight: 'bold' }}>Сегодня: {currentDate}</p>

      {/* Форма*/}
      <form onSubmit={handleAddTask} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input 
          type="text" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          placeholder="Название задания" 
          required 
          style={{ flexGrow: 1, padding: '8px' }}
        />
        <input 
          type="date" 
          value={deadline} 
          onChange={(e) => setDeadline(e.target.value)} 
          required 
          style={{ padding: '8px' }}
        />
        <button type="submit" style={{ padding: '8px 16px', cursor: 'pointer' }}>Добавить</button>
      </form>
</div>
  );
}

export default App;