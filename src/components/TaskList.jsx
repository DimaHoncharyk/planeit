export default function TaskList({ tasks }) {
    return (
      <div className="mb-6">
        <h2 className="text-xl font-bold mb-2">Список задач</h2>
         <ul className="space-y-2">
          {tasks.map((task) => (
            <li
              key={task.id}
              className="p-3 border rounded bg-gray-50 flex justify-between"
            >
              <span>
                {task.text}
                {task.deadline && (
                  <span className="text-gray-500 text-sm ml-2">
                    • дедлайн: {task.deadline}
                  </span>
                )}
              </span>
               {task.day ? (
                <span className="text-blue-600 text-sm">
                  📅 у календарі: {task.day}
                </span>
              ) : (
                <span className="text-gray-500 text-sm">не розподілена</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    );
  }
 