import React, { useState, useEffect } from 'react';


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

  
  useEffect(() => {
    document.body.style.backgroundColor = '#121214';
    document.body.style.margin = '0';
  }, []);

  // Добавление задания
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

  
  const theme = {
    background: '#121214',      
    surface: '#1e1e24',         
    surfaceLight: '#2a2a32',    
    textMain: '#f3f4f6',        
    textMuted: '#9ca3af',       
    accent: '#6366f1',          
    accentHover: '#4f46e5',
    
    
    overdueBg: '#2d191e',       
    overdueBorder: '#4c1d24',   
    overdueText: '#f87171'      
  };

  return (
    <div style={{ 
      maxWidth: '600px', 
      margin: '40px auto', 
      padding: '24px', 
      fontFamily: 'system-ui, -apple-system, sans-serif',
      color: theme.textMain,
      backgroundColor: theme.surface,
      borderRadius: '12px',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.2), 0 2px 4px -1px rgba(0, 0, 0, 0.14)'
    }}>
      <h2 style={{ marginTop: 0, fontWeight: '700', letterSpacing: '-0.025em' }}>Отслеживание дедлайнов</h2>
      <p style={{ color: theme.textMuted, fontWeight: '500', marginBottom: '24px' }}>Сегодня: {currentDate}</p>

      {/* Форма*/}
      <form onSubmit={handleAddTask} style={{ display: 'flex', gap: '10px', marginBottom: '24px' }}>
        <input 
          type="text" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          placeholder="Название задания" 
          required 
          style={{ 
            flexGrow: 1, 
            padding: '10px 14px', 
            backgroundColor: theme.surfaceLight, 
            border: '1px solid #374151', 
            borderRadius: '6px', 
            color: theme.textMain,
            outline: 'none'
          }}
        />
        <input 
          type="date" 
          value={deadline} 
          onChange={(e) => setDeadline(e.target.value)} 
          required 
          style={{ 
            padding: '10px 14px', 
            backgroundColor: theme.surfaceLight, 
            border: '1px solid #374151', 
            borderRadius: '6px', 
            color: theme.textMain,
            outline: 'none',
            colorScheme: 'dark' 
          }}
        />
        <button 
          type="submit" 
          style={{ 
            padding: '10px 20px', 
            cursor: 'pointer', 
            backgroundColor: theme.accent, 
            color: '#fff', 
            border: 'none', 
            borderRadius: '6px',
            fontWeight: '600',
            transition: 'background-color 0.2s'
          }}
          onMouseEnter={(e) => e.target.style.backgroundColor = theme.accentHover}
          onMouseLeave={(e) => e.target.style.backgroundColor = theme.accent}
        >
          Добавить
        </button>
      </form>

      {/* ФИльтрация */}
      <div style={{ 
        marginBottom: '24px', 
        padding: '14px 18px', 
        backgroundColor: theme.surfaceLight, 
        borderRadius: '8px',
        border: '1px solid #374151',
        display: 'flex',
        alignItems: 'center'
      }}>
        <label htmlFor="filter" style={{ marginRight: '12px', fontWeight: '600', color: theme.textMuted }}>Фильтр:</label>
        <select 
          id="filter" 
          value={filter} 
          onChange={(e) => setFilter(e.target.value)} 
          style={{ 
            padding: '6px 12px', 
            backgroundColor: theme.surface, 
            color: theme.textMain, 
            border: '1px solid #4b5563', 
            borderRadius: '6px',
            outline: 'none',
            cursor: 'pointer'
          }}
        >
          <option value="all">Все задания</option>
          <option value="week">На текущей неделе</option>
          <option value="overdue">Просроченные</option>
        </select>
      </div>

      {/* Список*/}
      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {filteredTasks.length === 0 ? (
          <li style={{ textAlign: 'center', color: theme.textMuted, padding: '20px 0' }}>Нет заданий для отображения</li>
        ) : (
          filteredTasks.map(task => {
            const overdue = isOverdue(task.deadline);
            return (
              <li key={task.id} style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                padding: '14px 16px', 
                marginBottom: '10px',
                border: '1px solid',
                borderRadius: '8px',
     
                backgroundColor: overdue ? theme.overdueBg : theme.surfaceLight,
                borderColor: overdue ? theme.overdueBorder : '#374151',
                transition: 'all 0.2s'
              }}>
                <span style={{ fontWeight: '500' }}>{task.name}</span>
                <span style={{ 
                  color: overdue ? theme.overdueText : theme.textMuted, 
                  fontWeight: '500',
                  fontSize: '0.95rem' 
                }}>
                  {new Date(task.deadline).toLocaleDateString('ru-RU')}
                  {overdue && ' (Просрочено)'}
                </span>
              </li>
            );
          })
        )}
      </ul>
    </div>
  );
}

export default App;