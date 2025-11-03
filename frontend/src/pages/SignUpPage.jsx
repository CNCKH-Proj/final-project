import React, { useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";
import { authService } from "../services/authService";
import { ethers, BrowserProvider } from "ethers";

const Signup = () => {
  const [formData, setFormData] = useState({
    email: "",
    username: "",
    password: "",
    userType: "farmer",
    walletAddress: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // Call your backend signup endpoint
      const result = await authService.signup(
        formData.email,
        formData.password,
        formData.username,
        formData.userType,
        formData.walletAddress
      );

      if (result.user) {
        console.log("Signup successful:", result);

        // Store user data in localStorage or context
        localStorage.setItem("user", JSON.stringify(result.user));

        // Redirect to dashboard or home page
        navigate("/dashboard");
      } else {
        throw new Error(result.error || "Signup failed");
      }
    } catch (error) {
      console.error("Signup error:", error);
      setError(error.message || "Failed to create account. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleWalletConnect = async () => {
    console.log("Connect Wallet clicked");
    await window.ethereum.request({
      method: "wallet_requestPermissions",
      params: [{ eth_accounts: {} }],
    });

    // 2. Force Chain Switch (Usually guarantees a modal prompt for the user)
    // Requesting a switch to a different network forces the wallet UI to open.
    // The user MUST interact with this prompt.
    await window.ethereum.request({
      method: "wallet_switchEthereumChain",
      params: [{ chainId: '0x7a69' }],
    });
    // A Web3Provider wraps a standard Web3 provider, which is
    // what MetaMask injects as window.ethereum into each page
    const provider = new BrowserProvider(window.ethereum);

    // MetaMask requires requesting permission to connect users accounts
    const accounts = await provider.send("eth_requestAccounts", []);
    const userAddress = accounts[0];
    console.log("✅ Wallet Connected! Address:", userAddress);

    setFormData((prevState) => ({
      ...prevState,
      walletAddress: userAddress,
    }));
    // Add your wallet connection logic here
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">Digital Mandi</h2>

        {/* Error Message */}
        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="form-input"
              placeholder="Enter your email"
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <input
              type="text"
              id="username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              className="form-input"
              placeholder="Choose a username"
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="form-input"
              placeholder="Create a password"
              required
              disabled={loading}
              minLength="6"
            />
          </div>

          <div className="form-group">
            <label className="user-type-label">I am a:</label>
            <div className="user-type-options">
              <label className="user-type-option">
                <input
                  type="radio"
                  name="userType"
                  value="farmer"
                  checked={formData.userType === "farmer"}
                  onChange={handleChange}
                  disabled={loading}
                />
                Farmer
              </label>
              <label className="user-type-option">
                <input
                  type="radio"
                  name="userType"
                  value="trader"
                  checked={formData.userType === "trader"}
                  onChange={handleChange}
                  disabled={loading}
                />
                Trader
              </label>
            </div>
          </div>

          <div className="wallet-section">
            <button
              type="button"
              className="wallet-button"
              onClick={handleWalletConnect}
              disabled={loading}
            >
              Connect Wallet
            </button>
          </div>

          <button type="submit" className="login-button" disabled={loading}>
            {loading ? "Creating Account..." : "Sign Up"}
          </button>
        </form>

        <div className="login-footer">
          <p className="footer-text">
            Already have an account?{" "}
            <a href="/login" className="footer-link">
              Sign In
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
