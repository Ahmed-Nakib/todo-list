import { useState } from "react";

const App = () => {
  const [todo, setTodo] = useState<string[]>([]);
  const [text, setText] = useState("");

  const addTodo = () => {
    if (!text.trim()) return;
    setTodo([...todo, text.trim()]);
    setText("");
  };

  const deleteTodo = (index: number) => {
    setTodo(todo.filter((_, i) => i !==index))
  }
  return (
    <div className="p-6">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        type="text"
        className="p-2 border rounded w-full mb-2"
      />
      <button
        onClick={addTodo}
        className="px-3 py-1 bg-blue-500 text-white rounded mb-4"
      >
        Add Task
      </button>
       <ul>
        {todo.map((todo, i) => (
          <li key={i} className="flex justify-between mb-2">
            {todo} <button onClick={() => deleteTodo(i)} className="px-2 py-1 bg-red-500 text-white rounded">Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;
