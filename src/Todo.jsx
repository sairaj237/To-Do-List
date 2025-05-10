// import React, {useState} from "react";


// function Todo() {

//         const [tasks,setTasks]=useState([]);
//         const [newtasks,setNew]=useState("");

//         function handlechange(event){
//     setNew(event.target.value);
//         }        

// function addtask(event){
//     if(newtasks.trim()!==""){
//         setTasks(t=>[...t,newtasks]);
//         setNew("");
//     }
// }
// function deletetask(){
//     const updatedtasks=tasks.filter((_,i)=>i !== index);
//     setTasks(updatedtasks);
// }
// function movetasksup(index){
//     if(index>0){
//         const updatedtasks=[...tasks];
//         [updatedtasks[index],updatedtasks[index - 1]]=
//         [updatedtasks[index -1],updatedtasks[index]];
//         setTasks(updatedtasks);
//     }
// }
// function movetaskdown(index){
//     if(index < tasks.length-1){
//         const updatedtasks=[...tasks];
//         [updatedtasks[index],updatedtasks[index + 1]]=
//         [updatedtasks[index + 1],updatedtasks[index]];
//         setTasks(updatedtasks);
//     }
// }


//     return (
// <div className="todolist">
//     <h1>to do list</h1>
// <div>
//     <input type="text" placeholder="enter a task" value={newtasks} onChange={handlechange}/>
// <button className="add-button" onClick={addtask}>Add task</button>
// </div>
// <ol>
//     {tasks.map((task,index)=>
//     <li key={index}>
//         <span className="text">{task}</span>
//         <button
//         className="delete-button"
//         onClick={()=>deletetask(index)}>delete task</button>
//         <button
//         className="move-button"
//         onClick={()=>movetasksup(index)}>⬆️</button>
//         <button
//         className="move-button"
//         onClick={()=>movetaskdown(index)}>⬇️</button>
//     </li>)}
// </ol>

// </div>
//     );
// }

// export default Todo;


import React, { useState } from "react";

function Todo() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  function handleChange(event) {
    setNewTask(event.target.value);
  }

  function addTask() {
    if (newTask.trim() !== "") {
      setTasks((t) => [...t, newTask]);
      setNewTask("");
    }
  }

  function deleteTask(index) {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  }

  function moveTaskUp(index) {
    if (index > 0) {
      const updatedTasks = [...tasks];
      [updatedTasks[index], updatedTasks[index - 1]] = [
        updatedTasks[index - 1],
        updatedTasks[index],
      ];
      setTasks(updatedTasks);
    }
  }

  function moveTaskDown(index) {
    if (index < tasks.length - 1) {
      const updatedTasks = [...tasks];
      [updatedTasks[index], updatedTasks[index + 1]] = [
        updatedTasks[index + 1],
        updatedTasks[index],
      ];
      setTasks(updatedTasks);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-r from-[#D7EDE1] to-[#014872] flex flex-col items-center py-10">
      <h1 className="text-4xl font-bold text-white mb-8 drop-shadow-lg">To-Do List</h1>
      <div className="w-full max-w-md bg-white p-6 rounded-2xl shadow-lg">
        <div className="flex items-center space-x-4 mb-4">
          <input
            type="text"
            placeholder="Enter a task"
            value={newTask}
            onChange={handleChange}
            className="flex-1 p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            onClick={addTask}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-600 transition"
          >
            Add Task
          </button>
        </div>
        




        <ol className="list-decimal space-y-4 list-inside pl-0">
          {tasks.map((task, index) => (
            <li
              key={index}
              className="flex items-center justify-between bg-gray-100 p-4 rounded-lg shadow-md"
            >
              <p className="font-inter">{index+1}.</p>
              <span className="text-gray-700 font-medium">{task}</span>
              <div className="flex space-x-2">
                <button
                  onClick={() => deleteTask(index)}
                  className="bg-red-500 text-white px-2 py-1 rounded-md hover:bg-red-600 transition"
                >
                  Delete
                </button>
                <button
                  onClick={() => moveTaskUp(index)}
                  className=" text-white px-3 py-2 rounded-md hover:bg-gray-200 transition"
                >
                  ⬆️
                </button>
                <button
                  onClick={() => moveTaskDown(index)}
                  className=" text-white px-2 py-1 rounded-md  hover:bg-gray-200 transition"
                >
                  ⬇️
                </button>
              </div>
            </li>
          ))}
        </ol>
      </div>
      {tasks.length === 0 && (
        <div className="flex gap-4 justify-start w-full">
          <div className="w-full max-w-md bg-white p-6 rounded-xl shadow-md ml-10 mt-45 mr-10 transition-opacity duration-300 animate-fadeIn">
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">Stay Organized</h2>
           
    <ul className="list-disc list-inside text-gray-600 mt-2 space-y-1">
      <li>Keep your tasks in one place</li>
      <li>Create, edit, and manage your to-do items with ease.</li>
      <li>Never lose track of what matters.</li>
    </ul>
    
  </div>
  <div className="w-full max-w-md bg-white p-6 rounded-xl shadow-md mt-45 mr-10 transition-opacity duration-300 animate-fadeIn">
  <h2 className="text-2xl font-semibold text-gray-800 mb-2">Boost Productivity</h2>
 
<ul className="list-disc list-inside text-gray-600 mt-2 space-y-1">
<li>Do more in less time.</li>
<li>Reorder priorities, set clear goals, and get things done faster.</li>
<li>Designed for everyday efficiency.</li>
</ul>

</div>
<div className="w-full max-w-md bg-white p-6 rounded-xl shadow-md mt-45 mr-10 transition-opacity duration-300 animate-fadeIn">
  <h2 className="text-2xl font-semibold text-gray-800 mb-2">Simple & Intuitive</h2>
 
<ul className="list-disc list-inside text-gray-600 mt-2 space-y-1">
<li>No clutter. Just focus.</li>
<li>Enjoy a clean, distraction-free interface that works on all devices.</li>
<li>Perfect for personal and professional use.</li>
</ul>

</div>

</div>
)}
    </div>
  );
}

export default Todo;