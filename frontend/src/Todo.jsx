import { useState, useEffect } from "react";
import { useAuth } from "./context/AuthContext";
import { FaTrash, FaEdit, FaSave } from 'react-icons/fa';

function Todo() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [editingTask, setEditingTask] = useState(null);
  const [editedTitle, setEditedTitle] = useState("");
  const { user, token, logout } = useAuth();

  useEffect(() => {
    if (token) {
      console.log('Fetching tasks...');
      fetchTasks();
    }
  }, [token]);

  // Get the base API URL based on environment
  const getApiUrl = (endpoint = '') => {
    if (import.meta.env.PROD) {
      // In production, use the full URL from environment variables
      const baseUrl = import.meta.env.VITE_API_URL || 'https://to-do-list-jomy.onrender.com';
      return `${baseUrl}${endpoint}`;
    }
    // In development, use the endpoint as-is (proxy will add /api)
    return endpoint;
  };

  async function fetchTasks() {
    try {
      console.log('Token:', token);
      const response = await fetch(getApiUrl('/api/v1/tasks'), {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      console.log('Response status:', response.status);
      if (response.ok) {
        const data = await response.json();
        console.log('Fetched tasks:', data);
        setTasks(data.tasks || []);
      } else {
        const errorText = await response.text();
        console.error('Failed to fetch tasks. Status:', response.status);
        console.error('Error response:', errorText);
      }
    } catch (error) {
      console.error('Error fetching tasks:', error);
      console.error('Error details:', error.message);
      if (error.response) {
        console.error('Response data:', error.response.data);
        console.error('Response status:', error.response.status);
        console.error('Response headers:', error.response.headers);
      }
      console.error('Error stack:', error.stack);
    }
  }

  function handleChange(event) {
    setNewTask(event.target.value);
  }

  async function addTask(e) {
    e.preventDefault();
    if (!newTask.trim()) return;

    try {
      const response = await fetch(getApiUrl('/api/v1/tasks'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ title: newTask })
      });

      if (response.ok) {
        const data = await response.json();
        console.log('Added task:', data);
        setTasks(prevTasks => [...prevTasks, data.task]);
        setNewTask("");
      } else {
        console.error('Failed to add task:', await response.text());
      }
    } catch (error) {
      console.error('Error adding task:', error);
    }
  }

  async function deleteTask(taskId, index) {
    try {
      const response = await fetch(getApiUrl(`/api/v1/tasks/${taskId}`), {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        setTasks(prevTasks => prevTasks.filter((_, i) => i !== index));
      } else {
        console.error('Failed to delete task:', await response.text());
      }
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  }

  async function moveTaskUp(taskId, index) {
    console.log('Moving task up:', { taskId, index, totalTasks: tasks.length });
    if (index > 0) {
      try {
        const response = await fetch(getApiUrl('/api/v1/tasks/reorder'), {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({
            taskId,
            direction: 'up'
          })
        });

        if (response.ok) {
          const data = await response.json();
          console.log('Move up successful, new tasks:', data.tasks);
          setTasks(data.tasks);
        } else {
          const errorText = await response.text();
          console.error('Failed to move task up. Status:', response.status, 'Error:', errorText);
        }
      } catch (error) {
        console.error('Error in moveTaskUp:', error);
        if (error.response) {
          console.error('Response data:', await error.response.text());
        }
      }
    }
  }

  async function moveTaskDown(taskId, index) {
    console.log('Moving task down:', { taskId, index, totalTasks: tasks.length });
    if (index < tasks.length - 1) {
      try {
        const response = await fetch(getApiUrl('/api/v1/tasks/reorder'), {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({
            taskId,
            direction: 'down'
          })
        });

        if (response.ok) {
          const data = await response.json();
          console.log('Move down successful, new tasks:', data.tasks);
          setTasks(data.tasks);
        } else {
          const errorText = await response.text();
          console.error('Failed to move task down. Status:', response.status, 'Error:', errorText);
        }
      } catch (error) {
        console.error('Error in moveTaskDown:', error);
        if (error.response) {
          console.error('Response data:', await error.response.text());
        }
      }
    }
  }

  const handleStartEdit = (task) => {
    setEditingTask(task._id);
    setEditedTitle(task.title);
  };

  const handleCancelEdit = () => {
    setEditingTask(null);
    setEditedTitle("");
  };

  const handleSaveEdit = async (taskId) => {
    if (!editedTitle.trim()) {
      handleCancelEdit();
      return;
    }

    try {
      const response = await fetch(getApiUrl(`/api/v1/tasks/${taskId}`), {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ title: editedTitle })
      });

      if (response.ok) {
        const { task: updatedTask } = await response.json();
        setTasks(prevTasks => 
          prevTasks.map(task => 
            task._id === taskId ? { ...task, ...updatedTask } : task
          )
        );
        setEditingTask(null);
        setEditedTitle("");
      } else {
        const errorText = await response.text();
        console.error('Failed to update task:', errorText);
      }
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  // Handle Enter key press in input
  const handleKeyPress = (event) => {
    if (event.key === 'Enter') {
      addTask();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-[#D7EDE1] to-[#014872] flex flex-col items-center py-10">
      <div className="w-full max-w-md flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-white drop-shadow-lg">To-Do List</h1>
        <button
          onClick={logout}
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
            onKeyPress={handleKeyPress}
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
              
              {editingTask === task._id ? (
                <div className="flex-1 mx-4">
                  <input
                    type="text"
                    value={editedTitle}
                    onChange={(e) => setEditedTitle(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                    autoFocus
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleSaveEdit(task._id);
                      if (e.key === 'Escape') handleCancelEdit();
                    }}
                  />
                </div>
              ) : (
                <span className="text-gray-700 font-medium flex-1 mx-4">
                  {task.title}
                </span>
              )}
              
              <div className="flex space-x-1">
                {editingTask === task._id ? (
                  <>
                    <button
                      onClick={() => handleSaveEdit(task._id)}
                      className="text-green-500 hover:text-green-700 p-2 rounded-full hover:bg-green-100 transition-colors"
                      title="Save changes"
                      aria-label="Save changes"
                    >
                      <FaSave className="w-4 h-4" />
                    </button>
                    <button
                      onClick={handleCancelEdit}
                      className="text-gray-500 hover:text-gray-700 p-2 rounded-full hover:bg-gray-200 transition-colors"
                      title="Cancel"
                      aria-label="Cancel editing"
                    >
                      ✕
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => handleStartEdit(task)}
                      className="text-blue-500 hover:text-blue-700 p-2 rounded-full hover:bg-blue-100 transition-colors"
                      title="Edit task"
                      aria-label="Edit task"
                    >
                      <FaEdit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteTask(task._id, index)}
                      className="text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-100 transition-colors"
                      title="Delete task"
                      aria-label="Delete task"
                    >
                      <FaTrash className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => moveTaskUp(task._id, index)}
                      className="text-white px-3 py-2 rounded-md hover:bg-gray-200 transition"
                    >
                      ⬆️
                    </button>
                    <button
                      onClick={() => moveTaskDown(task._id, index)}
                      className="text-white px-2 py-1 rounded-md hover:bg-gray-200 transition"
                    >
                      ⬇️
                    </button>
                  </>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>

      {tasks.length === 0 && (
        <div className="flex flex-wrap gap-4 justify-center w-full px-4 mt-45">
          <div className="w-full sm:w-auto max-w-md bg-white p-6 rounded-xl shadow-md transition-opacity duration-300 animate-fadeIn">
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">Welcome, {user.username}!</h2>
            <ul className="list-disc list-inside text-gray-600 mt-2 space-y-1">
              <li key="welcome-1">Keep your tasks in one place</li>
              <li key="welcome-2">Create, edit, and manage your to-do items with ease.</li>
              <li key="welcome-3">Never lose track of what matters.</li>
            </ul>
          </div>

          <div className="w-full sm:w-auto max-w-md bg-white p-6 rounded-xl shadow-md transition-opacity duration-300 animate-fadeIn">
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">Boost Productivity</h2>
            <ul className="list-disc list-inside text-gray-600 mt-2 space-y-1">
              <li key="productivity-1">Do more in less time.</li>
              <li key="productivity-2">Reorder priorities, set clear goals, and get things done faster.</li>
              <li key="productivity-3">Designed for everyday efficiency.</li>
            </ul>
          </div>

          <div className="w-full sm:w-auto max-w-md bg-white p-6 rounded-xl shadow-md transition-opacity duration-300 animate-fadeIn">
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">Simple & Intuitive</h2>
            <ul className="list-disc list-inside text-gray-600 mt-2 space-y-1">
              <li key="simple-1">No clutter. Just focus.</li>
              <li key="simple-2">Enjoy a clean, distraction-free interface that works on all devices.</li>
              <li key="simple-3">Perfect for personal and professional use.</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

export default Todo;
