const API_BASE_URL = 'http://localhost:5000';

export const authService = {
  // Signup with all user data
  async signup(email, password, username, userType) {
    const response = await fetch(`${API_BASE_URL}/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ 
        email, 
        password, 
        username, 
        userType 
      }),
    });
    return await response.json();
  },

  // Login
  async login(email, password) {
    const response = await fetch(`${API_BASE_URL}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });
    return await response.json();
  },

  // Logout
  async logout() {
    const response = await fetch(`${API_BASE_URL}/logout`, {
      method: 'POST',
    });
    return await response.json();
  },

  // Get user data
  async getUserData(userId) {
    const response = await fetch(`${API_BASE_URL}/user/${userId}`);
    return await response.json();
  }
};