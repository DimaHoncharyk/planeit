import { useTasks } from "../hooks/useTasks.jsx";

const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
  "Ideas",
];

const getCardStyles = (index) => {
  const styles = [
    { border: 'border-cyber-cyan', text: 'text-cyber-cyan', bg: 'bg-cyber-cyan', shadow: 'hover:shadow-glow-cyan' },
    { border: 'border-cyber-pink', text: 'text-cyber-pink', bg: 'bg-cyber-pink', shadow: 'hover:shadow-glow-pink' },
    { border: 'border-cyber-purple', text: 'text-cyber-purple', bg: 'bg-cyber-purple', shadow: 'hover:shadow-neon-purple' },
    { border: 'border-cyber-green', text: 'text-cyber-green', bg: 'bg-cyber-green', shadow: 'hover:shadow-neon-green' },
    { border: 'border-cyber-blue', text: 'text-cyber-blue', bg: 'bg-cyber-blue', shadow: 'hover:shadow-glow-cyan' },
    { border: 'border-cyber-cyan', text: 'text-cyber-cyan', bg: 'bg-cyber-cyan', shadow: 'hover:shadow-glow-cyan' },
    { border: 'border-cyber-pink', text: 'text-cyber-pink', bg: 'bg-cyber-pink', shadow: 'hover:shadow-glow-pink' },
    { border: 'border-cyber-purple', text: 'text-cyber-purple', bg: 'bg-cyber-purple', shadow: 'hover:shadow-neon-purple' },
  ];
  return styles[index % styles.length];
};

export default function CalendarWeek() {
  const { tasks } = useTasks();

  return (
    <div className="grid grid-cols-4 gap-4 h-full">
      {days.map((day, index) => {
        const style = getCardStyles(index);

        return (
          <div
            key={day}
            className={`bg-card-bg rounded-lg p-4 flex flex-col min-h-[200px] border ${style.border} border-opacity-30 hover:border-opacity-100 transition-all duration-300 ${style.shadow} relative overflow-hidden group`}
          >
            {/* Эффект свечения при наведении */}
            <div className={`absolute inset-0 ${style.bg} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
            
            {/* Tasks list */}
            <div className="flex-1 mb-4 relative z-10">
              {tasks[day] && tasks[day].length > 0 ? (
                <ul className="space-y-2">
                  {tasks[day].map((task) => (
                    <li
                      key={task.id}
                      className={`${style.text} text-sm flex items-start gap-2 font-medium`}
                    >
                      <span className={`${style.text} text-xs mt-1.5`}>▸</span>
                      <span className="text-cyber-cyan">{task.text}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className={`${style.text} text-xs opacity-30 font-mono`}>
                  [EMPTY]
                </div>
              )}
            </div>
            
            {/* Day name at the bottom */}
            <h3 className={`${style.text} font-black text-base mt-auto relative z-10 uppercase tracking-wider`}>
              {day}
            </h3>
          </div>
        );
      })}
    </div>
  );
}
