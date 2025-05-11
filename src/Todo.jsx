// import { useState, useEffect } from "react";
// import { createTodo, getUserTodos, updateTodo, deleteTodo } from "./services/api";
// import Auth from "./components/Auth";

// function Todo() {
//   const [tasks, setTasks] = useState([]);
//   const [newTask, setNewTask] = useState("");
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const userId = localStorage.getItem('userId');
//     if (userId) {
//       loadUserTasks(userId);
//       setUser({ _id: userId });
//     } else {
//       setLoading(false);
//     }
//   }, []);

//   const loadUserTasks = async (userId) => {
//     try {
//       const response = await getUserTodos(userId);
//       if (response.lists) {
//         setTasks(response.lists);
//       }
//     } catch (error) {
//       console.error("Error loading tasks:", error);
//     }
//     setLoading(false);
//   };

//   const handleChange = (event) => {
//     setNewTask(event.target.value);
//   };

//   const addTask = async () => {
//     if (newTask.trim() !== "") {
//       try {
//         const todoData = {
//           title: newTask,
//           body: newTask,
//           userId: user._id
//         };
//         const response = await createTodo(todoData);
//         if (response.list) {
//           setTasks((t) => [...t, response.list]);
//           setNewTask("");
//         }
//       } catch (error) {
//         console.error("Error adding task:", error);
//       }
//     }
//   };

//   const deleteTask = async (index) => {
//     try {
//       const task = tasks[index];
//       await deleteTodo(task._id, user._id);
//       const updatedTasks = tasks.filter((_, i) => i !== index);
//       setTasks(updatedTasks);
//     } catch (error) {
//       console.error("Error deleting task:", error);
//     }
//   };

//   const moveTaskUp = async (index) => {
//     if (index > 0) {
//       try {
//         const updatedTasks = [...tasks];
//         [updatedTasks[index], updatedTasks[index - 1]] = [
//           updatedTasks[index - 1],
//           updatedTasks[index],
//         ];
        
//         // Update task positions in backend
//         await updateTodo(updatedTasks[index]._id, {
//           title: updatedTasks[index].title,
//           body: updatedTasks[index].body
//         });
//         await updateTodo(updatedTasks[index - 1]._id, {
//           title: updatedTasks[index - 1].title,
//           body: updatedTasks[index - 1].body
//         });
        
//         setTasks(updatedTasks);
//       } catch (error) {
//         console.error("Error moving task:", error);
//       }
//     }
//   };

//   const moveTaskDown = async (index) => {
//     if (index < tasks.length - 1) {
//       try {
//         const updatedTasks = [...tasks];
//         [updatedTasks[index], updatedTasks[index + 1]] = [
//           updatedTasks[index + 1],
//           updatedTasks[index],
//         ];
        
//         // Update task positions in backend
//         await updateTodo(updatedTasks[index]._id, {
//           title: updatedTasks[index].title,
//           body: updatedTasks[index].body
//         });
//         await updateTodo(updatedTasks[index + 1]._id, {
//           title: updatedTasks[index + 1].title,
//           body: updatedTasks[index + 1].body
//         });
        
//         setTasks(updatedTasks);
//       } catch (error) {
//         console.error("Error moving task:", error);
//       }
//     }
//   };

//   const handleAuthSuccess = (userData) => {
//     setUser(userData);
//     loadUserTasks(userData._id);
//   };

//   if (!user) {
//     return <Auth onAuthSuccess={handleAuthSuccess} />;
//   }

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gradient-to-r from-[#D7EDE1] to-[#014872] flex items-center justify-center">
//         <div className="text-white text-2xl">Loading...</div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-r from-[#D7EDE1] to-[#014872] flex flex-col items-center py-10">
//       <div className="flex items-center w-full max-w-md mt-45">
//         <h1 className="text-4xl font-bold text-white drop-shadow-lg flex-grow">To-Do List</h1>
//         <button
//           onClick={() => {
//             localStorage.removeItem('userId');
//             setUser(null);
//           }}
//           className="bg-red-500 text-white px-4 py-2 rounded-lg shadow hover:bg-red-600 transition"
//         >
//           Logout
//         </button>
//       </div>

//       <div className="w-full max-w-md bg-white p-6 rounded-2xl shadow-lg">
//         <div className="flex items-center space-x-4 mb-4">
//           <input
//             type="text"
//             placeholder="Enter a task"
//             value={newTask}
//             onChange={handleChange}
//             className="flex-1 p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
//           />
//           <button
//             onClick={addTask}
//             className="bg-blue-500 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-600 transition"
//           >
//             Add Task
//           </button>
//         </div>

//         <ol className="list-decimal space-y-4 list-inside pl-0">
//           {tasks.map((task, index) => (
//             <li
//               key={task._id}
//               className="flex items-center justify-between bg-gray-100 p-4 rounded-lg shadow-md"
//             >
//               <p className="font-inter">{index + 1}.</p>
//               <span className="text-gray-700 font-medium">{task.title}</span>
//               <div className="flex space-x-2">
//                 <button
//                   onClick={() => deleteTask(index)}
//                   className="bg-red-500 text-white px-2 py-1 rounded-md hover:bg-red-600 transition"
//                 >
//                   Delete
//                 </button>
//                 <button
//                   onClick={() => moveTaskUp(index)}
//                   className="text-white px-3 py-2 rounded-md hover:bg-gray-200 transition"
//                 >
//                   ⬆️
//                 </button>
//                 <button
//                   onClick={() => moveTaskDown(index)}
//                   className="text-white px-2 py-1 rounded-md hover:bg-gray-200 transition"
//                 >
//                   ⬇️
//                 </button>
//               </div>
//             </li>
//           ))}
//         </ol>
//       </div>

//       {tasks.length === 0 && (
//         <div className="flex flex-wrap gap-4 justify-center w-full px-4 mt-45">
//           <div className="w-full sm:w-auto max-w-md bg-white p-6 rounded-xl shadow-md transition-opacity duration-300 animate-fadeIn">
//             <h2 className="text-2xl font-semibold text-gray-800 mb-2">Stay Organized</h2>
//             <ul className="list-disc list-inside text-gray-600 mt-2 space-y-1">
//               <li>Keep your tasks in one place</li>
//               <li>Create, edit, and manage your to-do items with ease.</li>
//               <li>Never lose track of what matters.</li>
//             </ul>
//           </div>

//           <div className="w-full sm:w-auto max-w-md bg-white p-6 rounded-xl shadow-md transition-opacity duration-300 animate-fadeIn">
//             <h2 className="text-2xl font-semibold text-gray-800 mb-2">Boost Productivity</h2>
//             <ul className="list-disc list-inside text-gray-600 mt-2 space-y-1">
//               <li>Do more in less time.</li>
//               <li>Reorder priorities, set clear goals, and get things done faster.</li>
//               <li>Designed for everyday efficiency.</li>
//             </ul>
//           </div>

//           <div className="w-full sm:w-auto max-w-md bg-white p-6 rounded-xl shadow-md transition-opacity duration-300 animate-fadeIn">
//             <h2 className="text-2xl font-semibold text-gray-800 mb-2">Simple & Intuitive</h2>
//             <ul className="list-disc list-inside text-gray-600 mt-2 space-y-1">
//               <li>No clutter. Just focus.</li>
//               <li>Enjoy a clean, distraction-free interface that works on all devices.</li>
//               <li>Perfect for personal and professional use.</li>
//             </ul>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default Todo;

import { useState, useEffect } from "react";
import { createTodo, getUserTodos, updateTodo, deleteTodo } from "./services/api";
import Auth from "./components/Auth";

function Todo() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userId = localStorage.getItem('userId');
    if (userId) {
      loadUserTasks(userId);
      setUser({ _id: userId });
    } else {
      setLoading(false);
    }
  }, []);

  const loadUserTasks = async (userId) => {
    try {
      const response = await getUserTodos(userId);
      if (response.lists) {
        setTasks(response.lists);
      }
    } catch (error) {
      console.error("Error loading tasks:", error);
    }
    setLoading(false);
  };

  const handleChange = (event) => {
    setNewTask(event.target.value);
  };

  const addTask = async () => {
    if (newTask.trim() !== "") {
      try {
        const todoData = {
          title: newTask,
          body: newTask,
          userId: user._id
        };
        const response = await createTodo(todoData);
        if (response.list) {
          setTasks((t) => [...t, response.list]);
          setNewTask("");
        }
      } catch (error) {
        console.error("Error adding task:", error);
      }
    }
  };

  const deleteTask = async (index) => {
    try {
      const task = tasks[index];
      await deleteTodo(task._id, user._id);
      const updatedTasks = tasks.filter((_, i) => i !== index);
      setTasks(updatedTasks);
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  const moveTaskUp = async (index) => {
    if (index > 0) {
      try {
        const updatedTasks = [...tasks];
        [updatedTasks[index], updatedTasks[index - 1]] = [
          updatedTasks[index - 1],
          updatedTasks[index],
        ];
        
        // Update task positions in backend
        await updateTodo(updatedTasks[index]._id, {
          title: updatedTasks[index].title,
          body: updatedTasks[index].body
        });
        await updateTodo(updatedTasks[index - 1]._id, {
          title: updatedTasks[index - 1].title,
          body: updatedTasks[index - 1].body
        });
        
        setTasks(updatedTasks);
      } catch (error) {
        console.error("Error moving task:", error);
      }
    }
  };

  const moveTaskDown = async (index) => {
    if (index < tasks.length - 1) {
      try {
        const updatedTasks = [...tasks];
        [updatedTasks[index], updatedTasks[index + 1]] = [
          updatedTasks[index + 1],
          updatedTasks[index],
        ];
        
        // Update task positions in backend
        await updateTodo(updatedTasks[index]._id, {
          title: updatedTasks[index].title,
          body: updatedTasks[index].body
        });
        await updateTodo(updatedTasks[index + 1]._id, {
          title: updatedTasks[index + 1].title,
          body: updatedTasks[index + 1].body
        });
        
        setTasks(updatedTasks);
      } catch (error) {
        console.error("Error moving task:", error);
      }
    }
  };

  const handleAuthSuccess = (userData) => {
    setUser(userData);
    loadUserTasks(userData._id);
  };

  if (!user) {
    return <Auth onAuthSuccess={handleAuthSuccess} />;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-r from-[#D7EDE1] to-[#014872] flex items-center justify-center">
        <div className="text-white text-2xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-r from-[#D7EDE1] to-[#014872] flex flex-col items-center py-10">
      <div className="flex justify-center w-full max-w-md mb-8 mt-45">
        <h1 className="text-4xl font-bold text-white drop-shadow-lg flex-grow">To-Do List</h1>
        <button
          onClick={() => {
            localStorage.removeItem('userId');
            setUser(null);
          }}
          className="bg-red-500 text-white px-4 py-2 rounded-lg shadow hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>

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
              key={task._id}
              className="flex items-center justify-between bg-gray-100 p-4 rounded-lg shadow-md"
            >
              <p className="font-inter">{index + 1}.</p>
              <span className="text-gray-700 font-medium">{task.title}</span>
              <div className="flex space-x-2">
                <button
                  onClick={() => deleteTask(index)}
                  className="bg-red-500 text-white px-2 py-1 rounded-md hover:bg-red-600 transition"
                >
                  Delete
                </button>
                <button
                  onClick={() => moveTaskUp(index)}
                  className="text-white px-3 py-2 rounded-md hover:bg-gray-200 transition"
                >
                  ⬆️
                </button>
                <button
                  onClick={() => moveTaskDown(index)}
                  className="text-white px-2 py-1 rounded-md hover:bg-gray-200 transition"
                >
                  ⬇️
                </button>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {tasks.length === 0 && (
        <div className="flex flex-wrap gap-4 justify-center w-full px-4 mt-45">
          <div className="w-full sm:w-auto max-w-md bg-white p-6 rounded-xl shadow-md transition-opacity duration-300 animate-fadeIn">
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">Stay Organized</h2>
            <ul className="list-disc list-inside text-gray-600 mt-2 space-y-1">
              <li>Keep your tasks in one place</li>
              <li>Create, edit, and manage your to-do items with ease.</li>
              <li>Never lose track of what matters.</li>
            </ul>
          </div>

          <div className="w-full sm:w-auto max-w-md bg-white p-6 rounded-xl shadow-md transition-opacity duration-300 animate-fadeIn">
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">Boost Productivity</h2>
            <ul className="list-disc list-inside text-gray-600 mt-2 space-y-1">
              <li>Do more in less time.</li>
              <li>Reorder priorities, set clear goals, and get things done faster.</li>
              <li>Designed for everyday efficiency.</li>
            </ul>
          </div>

          <div className="w-full sm:w-auto max-w-md bg-white p-6 rounded-xl shadow-md transition-opacity duration-300 animate-fadeIn">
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
