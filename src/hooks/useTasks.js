import { useState, useEffect } from "react";


export function useTasks() {
 const [tasks, setTasks] = useState(() => {
   const stored = localStorage.getItem("tasks");
   return stored ? JSON.parse(stored) : [];
 });


 useEffect(() => {
   localStorage.setItem("tasks", JSON.stringify(tasks));
 }, [tasks]);


 function addTask(text, deadline) {
   const newTask = {
     id: Date.now(),
     text,
     deadline,
     day: null,
   };
   setTasks([...tasks, newTask]);
 }


 function moveTask(taskId, day) {
   setTasks((prev) =>
     prev.map((t) => (t.id === taskId ? { ...t, day: day } : t))
   );
 }


 return { tasks, addTask, moveTask };
}
