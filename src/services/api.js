// src/services/apiService.js

const API_BASE_URL = 'http://localhost:8080/account';

export const registerUser = async (userData) => {
  const response = await fetch(`${API_BASE_URL}/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(userData),
  });

  // Throw an error if the response is not ok
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Registration failed');
  }

  return response.json();
};

// You can add more functions for other endpoints here, e.g., login, etc.
// export const loginUser = async (credentials) => { ... };