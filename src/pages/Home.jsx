import TaskForm from "../components/TaskForm";
import CalendarWeek from "../components/CalendarWeek";

export default function Home() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">PlanIT — Weekly Planner</h1>
      <TaskForm />
      <CalendarWeek />
    </div>
  );
}
