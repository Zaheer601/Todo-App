import { useState, useContext } from "react";
import { TodoContext } from "../context/TodoContext";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
const AddTask = () => {
  const element = useSelector((state) => state.auth);
  const { tasks, addTask } = useContext(TodoContext); // get both
  const [input, setInput] = useState("");

  const handleAdd = () => {
    if (!input.trim()) return;

    addTask({
      id: Date.now(),
      text: input,
    });

    setInput("");
  };
console.log(tasks);
  return (
    <div class=" bg-blue-950 h-screen w-full p-6 box-border overflow-hidden sm:p-10">
      <h1 class="text-6xl sm:text-9xl sm:text-center text-slate-200 font-sans font-extrabold capitalize">
        Hi {element?.user?.name}! Let us organize your Days
      </h1>
      <div className="wrapper py-20 w-full h-full sm:h-fit max-sm:flex-col flex sm:justify-center sm:items-center">
        <input
          type="text"
          placeholder="Add Your Task"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="p-4 sm:p-5 rounded-full sm:w-1/3 sm:rounded-e-none sm:rounded"
        />

        <button
          onClick={handleAdd}
          className=" bg-red-600 text-white text-md font-bold px-8 py-3 rounded-full mt-4 sm:py-5 sm:rounded-s-none sm:rounded sm:mt-0"
        >
          Add Task
        </button>
      </div>
      <Link to="/Dashboard">
        <button className=" bg-blue-600 px-8 py-2 sm:px-8 sm:py-4 sm:w-80 text-white text-lg font-semibold  rounded-full  fixed right-3 bottom-5 -mr-6 sm:-mr-[280px] hover:mr-0 hover:bg-orange-600 transition-all duration-1000">
          Tasks
        </button>
      </Link>
    </div>
  );
};

export default AddTask;
