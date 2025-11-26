import Header from "../components/Header.jsx";
import TaskForm from "../components/TaskForm.jsx";
import TaskList from "../components/TaskList.jsx";
import CalendarWeek from "../components/CalendarWeek.jsx";
import { useTasks } from "../hooks/useTasks.js";


export default function Home() {
 const { tasks, addTask, moveTask } = useTasks();


 return (
   <div className="max-w-4xl mx-auto p-4">
     <Header />
     <TaskForm onAddTask={addTask} />
     <TaskList tasks={tasks} />
     <CalendarWeek tasks={tasks} onTaskMove={moveTask} />
   </div>
 );
}
