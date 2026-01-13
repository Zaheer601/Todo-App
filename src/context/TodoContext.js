import { createContext, useState, useEffect } from "react";

export const TodoContext = createContext(null);
   
const TodoProvider = ({ children }) => {
  const saved = localStorage.getItem("tasks");
  const [tasks, setTasks] = useState(saved ? JSON.parse(saved) : []);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => {
    setTasks((prev) => [...prev, task]);
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

const completeTask = (id) => {
  setTasks((prev) =>
    prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
  );
};




  return (
    <TodoContext.Provider value={{ tasks, addTask, deleteTask, completeTask, completed }}>
      {children}
    </TodoContext.Provider>
  );
};

export default TodoProvider;
