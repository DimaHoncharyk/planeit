import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

const days = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Нд"];

export default function CalendarWeek({ tasks, onTaskMove }) {
  function handleDragEnd(result) {
    if (!result.destination) return;

    const taskId = Number(result.draggableId);
    const day = result.destination.droppableId;

    onTaskMove(taskId, day);
  }

  return (
    <div>
      <h2 className="text-xl font-bold mb-2">Календар</h2>

      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="grid grid-cols-7 gap-3">
          {days.map((day) => (
            <Droppable droppableId={day} key={day}>
              {(provided) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className="min-h-[150px] border p-2 rounded bg-gray-50"
                >
                  <h3 className="font-semibold mb-2">{day}</h3>

                  {tasks
                    .filter((t) => t.day === day)
                    .map((t, index) => (
                      <Draggable
                        draggableId={t.id.toString()}
                        index={index}
                        key={t.id}
                      >
                        {(provided) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            className="p-2 bg-white border rounded shadow-sm mb-2"
                          >
                            {t.text}
                          </div>
                        )}
                      </Draggable>
                    ))}

                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          ))}
        </div>
      </DragDropContext>
    </div>
  );
}
