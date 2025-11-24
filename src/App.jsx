import { useState } from 'react';

function App() {
  const [tasks, setTasks] = useState({
    Monday: [], Tuesday: [], Wednesday: [], Thursday: [],
    Friday: [], Saturday: [], Sunday: [], Ideas: []
  });
  const [editingTask, setEditingTask] = useState(null);
  const [editText, setEditText] = useState('');
  const [selectedDay, setSelectedDay] = useState('Ideas');
  const [newTaskText, setNewTaskText] = useState('');

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday', 'Ideas'];

  const addTask = () => {
    if (!newTaskText.trim()) return;
    const newTask = { id: Date.now(), text: newTaskText.trim(), completed: false };
    setTasks(prev => ({ ...prev, [selectedDay]: [...prev[selectedDay], newTask] }));
    setNewTaskText('');
  };

  const toggleTask = (day, taskId) => {
    setTasks(prev => ({
      ...prev,
      [day]: prev[day].map(t => t.id === taskId ? { ...t, completed: !t.completed } : t)
    }));
  };

  const startEdit = (day, task) => {
    setEditingTask({ day, taskId: task.id });
    setEditText(task.text);
  };

  const saveEdit = () => {
    if (!editingTask || !editText.trim()) return;
    setTasks(prev => ({
      ...prev,
      [editingTask.day]: prev[editingTask.day].map(t =>
        t.id === editingTask.taskId ? { ...t, text: editText.trim() } : t
      )
    }));
    setEditingTask(null);
    setEditText('');
  };

  const cancelEdit = () => {
    setEditingTask(null);
    setEditText('');
  };

  return (
    <div className="min-h-screen flex relative overflow-hidden bg-gradient-to-r from-black via-[#0a0a1a] to-[#0a1a2a]">

      {/* Фоновые неоновые шары */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-96 h-96 bg-cyan-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-32 right-32 w-80 h-80 bg-cyan-400 rounded-full blur-3xl opacity-25 animate-pulse delay-700"></div>
      </div>

      {/* Левая панель */}
      <div className="w-1/3 flex flex-col justify-center items-center px-10 relative z-10">

        <div className="w-full max-w-lg space-y-12 text-center">

          {/* Plan IT */}
          <h1 className="text-8xl font-black text-cyan-400 tracking-tight">
            Plan IT
          </h1>

          {/* Текст в одну строку */}
          <p className="text-2xl text-cyan-300 font-light leading-relaxed">
            No plan? Expect failure! Make a million-dollar plan with PlanIT.
          </p>

          {/* 2026 */}
          <div className="my-20">
            <span className="text-8xl font-black text-cyan-400 tracking-tight">
              2026
            </span>
          </div>

          {/* БОЛЬШОЙ ОТСТУП + Кнопка + Белое поле ввода */}
          <div className="space-y-8 pt-12">

            <button
              onClick={addTask}
              className="w-full py-5 bg-white text-black text-xl font-bold rounded-full shadow-2xl hover:shadow-cyan-400/50 hover:scale-105 transition-all duration-300"
            >
              Add New Task
            </button>

            {/* Белое поле ввода, как кнопка */}
            <input
              type="text"
              value={newTaskText}
              onChange={(e) => setNewTaskText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addTask()}
              placeholder="Enter your task..."
              className="w-full py-5 px-8 bg-white text-black placeholder-gray-500 text-xl rounded-full shadow-2xl focus:outline-none focus:ring-4 focus:ring-cyan-400/50 transition-all duration-300"
            />
          </div>

          {/* Кнопки дней */}
          <div className="flex flex-wrap justify-center gap-3 pt-10">
            {days.map((day) => (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`px-6 py-3 rounded-full font-bold text-sm transition-all ${
                  selectedDay === day
                    ? 'bg-white text-black shadow-lg'
                    : 'bg-gray-800 text-cyan-300 border border-cyan-600 hover:bg-gray-700'
                }`}
              >
                {day}
              </button>
            ))}
          </div>

          {/* With AI Help */}
          <div className="pt-16 text-cyan-400 font-semibold text-lg tracking-wider">
            · With AI Help ·
          </div>
        </div>
      </div>

      {/* Правая панель — календарь */}
      <div className="flex-1 p-10">
        <div className="grid grid-cols-4 gap-6 h-full">
          {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday', 'Ideas'].map((day) => {
            const dayTasks = tasks[day] || [];
            return (
              <div key={day} className="bg-[#0f0f1e]/80 backdrop-blur rounded-2xl p-6 border border-cyan-900 hover:border-cyan-500 transition-all group flex flex-col">
                <div className="flex-1 space-y-4 mb-6">
                  {dayTasks.map((task) => (
                    <div key={task.id} className="flex items-center gap-3 text-white">
                      <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => toggleTask(day, task.id)}
                        className="w-5 h-5 rounded accent-cyan-400"
                      />
                      {editingTask?.day === day && editingTask?.taskId === task.id ? (
                        <input
                          autoFocus
                          value={editText}
                          onChange={(e) => setEditText(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' ? saveEdit() : e.key === 'Escape' && cancelEdit()}
                          className="flex-1 bg-gray-900 px-3 py-2 rounded text-white border border-cyan-500"
                        />
                      ) : (
                        <span className={`flex-1 ${task.completed ? 'line-through text-gray-500' : ''}`}>
                          {task.text}
                        </span>
                      )}
                      <button
                        onClick={() => startEdit(day, task)}
                        className="opacity-0 group-hover:opacity-100 text-cyan-400 hover:text-white text-sm"
                      >
                        Edit
                      </button>
                    </div>
                  ))}
                </div>
                <h3 className="text-cyan-400 font-bold text-xl text-center mt-auto">{day}</h3>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default App;