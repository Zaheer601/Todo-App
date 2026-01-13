import { useContext } from "react";
import { TodoContext } from "../context/TodoContext";
import { Link } from "react-router-dom";

const Tasks = () => {
  const { tasks, deleteTask, completeTask, completed } =
    useContext(TodoContext);

  return (
    <>
      <div className="bg-blue-950 rounded-lg p-3 m-auto h-auto mt-10 sm:p-8">
        <ul className="space-y-4">
          {tasks.map((t) => (
            <li
              key={t.id}
              className={`p-4 rounded-xl text-white shadow flex justify-between
                ${t.completed ? "line-through bg-green-700" : "bg-slate-600/30"}
              `}
            >
              <span className="text-xl font-semibold">{t.text}</span>

              <div className="flex flex-col gap-4 sm:flex-row">
                <button
                  className="bg-orange-600 text-white px-3 py-2 rounded"
                  onClick={() => completeTask(t.id)}
                >
                  {t.completed ? "Completed" : "Mark Done"}
                </button>

                <button
                  onClick={() => deleteTask(t.id)}
                  className="bg-red-500 text-white px-3 py-2 rounded"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <Link to="/AddTask">
        <button className="max-sm:bg-blue-600 bg-blue-500 text-white font-semibold text-xl sm:w-1/12 py-6 px-5 rounded-full fixed  max-sm:left-0 sm: sm:py-3 sm:-right-24 sm:top-[580px]  hover:bg-orange-600 hover:right-0 transition-all duration-1000 top-[500px]">
          New
        </button>
      </Link>
    </>
  );
};

export default Tasks;
