import { useState } from "react";
import { getAiSuggestion } from "../utils/aiMock";


export default function TaskForm({ onAddTask }) {
 const [text, setText] = useState("");
 const [deadline, setDeadline] = useState("");
 const [aiHint, setAiHint] = useState("");


 function handleSubmit(e) {
   e.preventDefault();


   if (!text.trim()) return;


   onAddTask(text, deadline);


   const hint = getAiSuggestion(text);
   setAiHint(hint);


   setText("");
   setDeadline("");
 }


 return (
   <div className="mb-6">
     <form onSubmit={handleSubmit} className="flex gap-2">
       <input
         type="text"
         className="border p-2 rounded w-full"
         placeholder="Нова задача..."
         value={text}
         onChange={(e) => setText(e.target.value)}
       />
       <input
         type="date"
         className="border p-2 rounded"
         value={deadline}
         onChange={(e) => setDeadline(e.target.value)}
       />
       <button className="bg-blue-600 text-white px-4 py-2 rounded">
         Додати
       </button>
     </form>


     {aiHint && (
       <p className="mt-2 text-sm text-green-700 bg-green-100 p-2 rounded">
         💡 AI підказка: {aiHint}
       </p>
     )}
   </div>
 );
}
