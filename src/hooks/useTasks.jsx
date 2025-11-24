import { createContext, useContext, useState } from 'react';

const TasksContext = createContext(null);

export function TasksProvider({ children }) {
  const [tasks, setTasks] = useState({
    Monday: [],
    Tuesday: [],
    Wednesday: [],
    Thursday: [],
    Friday: [],
    Saturday: [],
    Sunday: [],
    Ideas: [],
  });

  const addTask = (taskText, day = 'Ideas') => {
    if (!taskText.trim()) return;
    
    const newTask = {
      id: Date.now(),
      text: taskText.trim(),
    };

    setTasks(prev => ({
      ...prev,
      [day]: [...prev[day], newTask],
    }));
  };

  const removeTask = (day, taskId) => {
    setTasks(prev => ({
      ...prev,
      [day]: prev[day].filter(task => task.id !== taskId),
    }));
  };

  return (
    <TasksContext.Provider value={{ tasks, addTask, removeTask }}>
      {children}
    </TasksContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TasksContext);
  if (!context) {
    throw new Error('useTasks must be used within TasksProvider');
  }
  return context;
}

