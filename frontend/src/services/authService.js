const API_BASE_URL = "http://localhost:5000";

export const authService = {
  // Signup function remains the same
  async signup(email, password, username, userType, walletAddress) {
    const response = await fetch(`${API_BASE_URL}/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
        username,
        userType,
        walletAddress,
      }),
    });
    return await response.json();
  },

  // Enhanced login function
  async login(email, password, walletAddress) {
    const response = await fetch(`${API_BASE_URL}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password, walletAddress }),
    });
    return await response.json();
  },

  async logout() {
    const response = await fetch(`${API_BASE_URL}/logout`, {
      method: "POST",
    });
    return await response.json();
  },
};
