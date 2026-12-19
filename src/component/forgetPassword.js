import React, { useState } from "react";
import "../../src/styles/Login.css";
import { RxCross2 } from "react-icons/rx";
import { toast } from 'react-toastify';
import { resetPassword } from "../API/Api";

const ForgetPassword = ({ onClose }) => {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const result = await resetPassword(email);
      toast.success(result.message || "OTP sent to your email");
      onClose();
    } catch (err) {
      const message = err.response?.data?.message || "Failed to send OTP";
      setError(message);
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-modal-overlay">
      <div className="login-modal">
        <button className="close-button" onClick={onClose}>
          <RxCross2 />
        </button>
        <h2>Forget Password</h2>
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
          <button type="submit" className="login-button" disabled={isLoading}>
            {isLoading ? "Sending OTP..." : "Send OTP Link"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ForgetPassword;
