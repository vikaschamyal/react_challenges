import React, { useState } from "react";

const Todolist = () => {
  const [lists, setlist] = useState(["coding"]);
  const [task, settask] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  // Add new task
  const handleAdd = () => {
    if (task.trim() === "") return;
    setlist([...lists, task]);
    settask("");
  };

  // Delete task
  const handleDelete = (indexToDelete) => {
    const updatedList = lists.filter((_, index) => index !== indexToDelete);
    setlist(updatedList);
  };

  // Prepare to edit a task (prefill input)
  const handleEdit = (index) => {
    settask(lists[index]);
    setEditIndex(index);
  };

  // Actually update task
  const handleUpdate = () => {
    if (editIndex === null || task.trim() === "") return;

    const updatedList = lists.map((item, index) =>
      index === editIndex ? task : item
    );

    setlist(updatedList);
    settask("");
    setEditIndex(null);
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Enter your task"
        value={task}
        onChange={(e) => settask(e.target.value)}
        className="p-2 border rounded"
      />

      <button
        onClick={handleAdd}
        className="bg-blue-500 p-2 m-2 rounded hover:bg-blue-600"
      >
        Add Task
      </button>

      <button
        onClick={handleUpdate}
        className="bg-green-500 p-2 m-2 rounded hover:bg-green-600"
      >
        Update Task
      </button>

      <hr />

      <ul className="bg-amber-100 p-2">
        {lists.map((list, index) => (
          <li key={index} className="bg-red-200 m-2 p-2 rounded flex items-center justify-between">
            <span>{list}</span>
            <div>
              <button
                onClick={() => handleDelete(index)}
                className="bg-red-500 p-2 rounded m-1 hover:bg-red-600"
              >
                DELETE
              </button>
              <button
                onClick={() => handleEdit(index)}
                className="bg-purple-500 p-2 rounded m-1 hover:bg-purple-600"
              >
                EDIT
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Todolist;
