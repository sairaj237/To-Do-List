// API Base URL will be relative to the current domain
const API_BASE_URL = '/api';

// Auth API calls
export const registerUser = async (userData) => {
  const response = await fetch(`${API_BASE_URL}/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(userData),
  });
  return response.json();
};

export const loginUser = async (credentials) => {
  const response = await fetch(`${API_BASE_URL}/auth/signin`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(credentials),
  });
  return response.json();
};

// Todo List API calls
export const createTodo = async (todoData) => {
  const response = await fetch(`${API_BASE_URL}/lists/create`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(todoData),
  });
  return response.json();
};

export const getUserTodos = async (userId) => {
  const response = await fetch(`${API_BASE_URL}/lists/user/${userId}`);
  return response.json();
};

export const updateTodo = async (listId, todoData) => {
  const response = await fetch(`${API_BASE_URL}/lists/${listId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(todoData),
  });
  return response.json();
};

export const deleteTodo = async (listId, userId) => {
  const response = await fetch(`${API_BASE_URL}/lists/${listId}/${userId}`, {
    method: 'DELETE',
  });
  return response.json();
}; 