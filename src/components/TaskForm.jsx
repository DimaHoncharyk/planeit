export default function TaskForm() {
    return (
      <form className="flex gap-2 mb-4">
        <input
          className="border p-2 rounded w-full"
          placeholder="Введіть задачу..."
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Додати
        </button>
      </form>
    );
  }
  