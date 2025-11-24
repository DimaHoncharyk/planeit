import { useState } from 'react';
import { useTasks } from '../hooks/useTasks.jsx';

export default function TaskForm() {
  const [taskText, setTaskText] = useState('');
  const { addTask } = useTasks();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (taskText.trim()) {
      addTask(taskText, 'Ideas');
      setTaskText('');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleSubmit}
          className="bg-card-bg text-cyber-cyan px-6 py-3 rounded-lg text-sm font-bold border border-cyber-cyan border-opacity-50 hover:border-opacity-100 hover:shadow-glow-cyan transition-all duration-300 hover:scale-105 relative overflow-hidden group"
        >
          <span className="relative z-10">Add New Task</span>
          <div className="absolute inset-0 bg-cyber-cyan opacity-0 group-hover:opacity-10 transition-opacity"></div>
        </button>
        <button
          type="button"
          onClick={handleSubmit}
          className="w-10 h-10 rounded-full bg-cyber-pink flex items-center justify-center hover:shadow-neon-pink transition-all duration-300 hover:scale-110 animate-glow-pulse"
        >
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={taskText}
          onChange={(e) => setTaskText(e.target.value)}
          placeholder="Enter your task..."
          className="w-full bg-black text-cyber-cyan px-4 py-4 rounded-lg text-base placeholder-cyber-cyan placeholder-opacity-50 focus:outline-none border border-cyber-cyan border-opacity-30 focus:border-opacity-100 focus:shadow-glow-cyan transition-all duration-300 font-medium"
        />
      </form>
    </div>
  );
}
