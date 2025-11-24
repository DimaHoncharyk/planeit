import TaskForm from "../components/TaskForm";
import CalendarWeek from "../components/CalendarWeek";
import { TasksProvider } from "../hooks/useTasks.jsx";

export default function Home() {
  return (
    <TasksProvider>
      <div className="min-h-screen flex relative overflow-hidden">
        {/* Киберпанк фоновые эффекты */}
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-40 pointer-events-none">
          <div className="absolute top-20 right-20 w-64 h-64 bg-cyber-pink rounded-full blur-3xl animate-glow-pulse"></div>
          <div className="absolute top-40 right-40 w-48 h-48 bg-cyber-purple rounded-full blur-2xl animate-glow-pulse" style={{ animationDelay: '0.5s' }}></div>
          <div className="absolute bottom-20 right-10 w-56 h-56 bg-cyber-cyan rounded-full blur-3xl animate-glow-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-60 right-60 w-32 h-32 bg-cyber-green rounded-full blur-xl animate-glow-pulse" style={{ animationDelay: '1.5s' }}></div>
        </div>

        {/* Левая панель - Hero Section */}
        <div className="w-1/3 p-8 flex flex-col justify-between relative z-10 border-r border-cyber-cyan border-opacity-30">
          <div>
            {/* Брендинг с неоновыми эффектами */}
            <div className="mb-8">
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-7xl font-black text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.8)]">20</span>
                <span className="text-7xl font-black text-neon-cyan animate-glow-pulse">26</span>
              </div>
              <h1 className="text-5xl font-black text-neon-pink mb-4 drop-shadow-[0_0_20px_rgba(255,0,255,0.8)]">
                Plan IT
              </h1>
              <p className="text-cyber-cyan text-lg max-w-xs leading-relaxed">
                No plan? Expect failure! Make a million-dollar plan with PlanIT.
              </p>
            </div>
            
            {/* Форма задач */}
            <TaskForm />
          </div>
          
          {/* AI Help Section с неоновым эффектом */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-cyber-purple flex items-center justify-center flex-shrink-0 shadow-neon-purple animate-glow-pulse">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
            </div>
            <div className="text-cyber-cyan text-sm font-bold">
              <div>With</div>
              <div className="text-neon-pink">AI Help</div>
            </div>
          </div>
        </div>
        
        {/* Правая панель - Календарь */}
        <div className="flex-1 p-8 relative z-10">
          <CalendarWeek />
        </div>
      </div>
    </TasksProvider>
  );
}
