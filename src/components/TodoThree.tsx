import { useState } from "react";

interface Todo {
  id: number;
  title: string;
  priority: "low" | "medium" | "high";
  completed: boolean;
}

const App = () => {
  const [text, setText] = useState("");
  const [todo, setTodo] = useState<Todo[]>([]);
  const [priority, setPriority] = useState<"low" | "medium" | "high">("medium");
  const [search, setSearch] = useState("");

  // Add Todo
  const addTodo = () => {
    if (!text.trim()) return;
    setTodo([
      ...todo,
      { id: Date.now(), title: text.trim(), priority, completed: false },
    ]);
     setText("");
     setPriority("medium");
  };

  // Todo Completed

  const toggleComplete = (id: number) => {
    setTodo(
      todo.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTodo = (id: number) => {
    setTodo(todo.filter((t) => t.id !== id));
  };

    const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-600 border-red-400";
      case "medium":
        return "bg-yellow-100 text-yellow-600 border-yellow-400";
      case "low":
        return "bg-green-100 text-green-600 border-green-400";
      default:
        return "";
    }
  };

    const filteredTodos = todo.filter((t) =>
    t.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center p-6">
      <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md">
        <h1 className="text-2xl font-bold text-center text-indigo-600 mb-4">
          ✨ সুন্দর Todo অ্যাপ
        </h1>

        {/* ইনপুট এরিয়া */}
        <div className="flex mb-3 gap-2">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="নতুন টাস্ক লিখুন..."
            className="flex-1 border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <select className="border rounded-lg p-2 text-gray-700">
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          <button
            className="bg-indigo-500 text-white px-4 py-2 rounded-lg hover:bg-indigo-600 transition"
            onClick={addTodo}
          >
            Add
          </button>
        </div>

        {/* সার্চ ফিল্ড */}
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="🔍 সার্চ করুন..."
          className="w-full border rounded-lg p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />

        {/* টাস্ক লিস্ট */}
        <ul>
          {filteredTodos.length > 0 ? (
            filteredTodos.map((t) => (
              <li
                key={t.id}
                className={`flex justify-between items-center mb-2 border-l-4 ${getPriorityColor(
                  t.priority
                )} p-2 rounded-lg transition-all ${
                t.completed ? "line-through opacity-60" : ""
              }`}
            >
              <div>
                <p className="font-medium">{t.title}</p>
                <span className="text-xs capitalize">{t.priority}</span>
              </div>

              <div className="flex gap-2">
                <button
                  className="px-2 py-1 bg-green-500 text-white rounded hover:bg-green-600"
                  onClick={() => toggleComplete(t.id)}
                >
                  ✓
                </button>
                <button
                onClick={() => deleteTodo(t.id)}
                 className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600">
                  ✗
                </button>
              </div>
            </li>
          )) ) : <p className="text-center text-gray-400">কোনো টাস্ক পাওয়া যায়নি 😴</p>}
          
        </ul>
      </div>
    </div>
  );
};

export default App;
