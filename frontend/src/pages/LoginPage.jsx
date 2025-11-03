import React, { useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";
import { authService } from "../services/authService";
import { BrowserProvider } from "ethers";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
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
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // Call login endpoint
      const result = await authService.login(
        formData.email,
        formData.password,
        formData.walletAddress
      );

      if (result.user) {
        console.log("Login successful:", result);

        // Store user data in localStorage
        localStorage.setItem("user", JSON.stringify(result.user));

        // Redirect based on user type
        if (result.user.userType === "farmer") {
          navigate("/farmer/dashboard");
        } else if (result.user.userType === "trader") {
          navigate("/trader/dashboard");
        } else {
          navigate("/farmer/dashboard"); // fallback
        }
      } else {
        throw new Error(result.error || "Login failed");
      }
    } catch (error) {
      console.error("Login error:", error);
      setError(
        error.message || "Failed to login. Please check your credentials."
      );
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
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="form-input"
              placeholder="Enter your password"
              required
              disabled={loading}
            />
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
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <div className="login-footer">
          <p className="footer-text">
            Don't have an account?{" "}
            <a href="/signup" className="footer-link">
              Sign Up
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
