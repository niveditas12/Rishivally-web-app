import React, { useState, useContext } from "react";
import "../../src/styles/Login.css";
import { RxCross2 } from "react-icons/rx";
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { loginUser } from '../API/Api';
import ForgetPassword from "./forgetPassword";
import { AuthContext } from "../context/AuthContext";

const Login = ({ onClose }) => {
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showForgetPassword, setShowForgetPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const response = await loginUser({
        email,
        password
      });

      if (response.status && response.data) {
        login(response.data, response.data.token);
        toast.success("Login successful!", {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
        });
        onClose();
      }
    } catch (error) {
      console.error("Login failed:", error);
      setError(error.response?.data?.message || "Login failed. Please try again.");
      toast.error(error.response?.data?.message || "Login failed. Please try again.", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPasswordClick = () => {
    setShowForgetPassword(true);
  };

  return (
    <>
      {showForgetPassword ? (
        <ForgetPassword onClose={() => setShowForgetPassword(false)} />
      ) : (
        <div
          className="login-modal-overlay"
          onClick={(e) => {
            if (e.target.classList.contains("login-modal-overlay")) {
              onClose();
            }
          }}
        >          <div className="login-modal">
            <button className="close-button" onClick={onClose}>
              <RxCross2 />
            </button>
            <h2>Login</h2>
            {error && <div className="error-message">{error}</div>}
            <form className="login-form" onSubmit={handleSubmit}>
              <label>
                Email <span className="required">*</span>
              </label>
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <label>
                Password <span className="required">*</span>
              </label>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <a href="#" className="forgot-password" onClick={handleForgotPasswordClick}>
                Forgot your password?
              </a>

              <button
                type="submit"
                className="login-button"
                disabled={isLoading}
              >
                {isLoading ? "Signing in..." : "Sign in"}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default Login;
