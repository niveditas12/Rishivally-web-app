import React, { useState } from "react";
import "../../src/styles/SignUp.css";
import { registerUser } from "../API/Api";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Link, useNavigate } from 'react-router-dom';
import Login from "./Login";

const SignUp = () => {
    const navigate = useNavigate();
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        email: "",
        password: "",
        confirmPassword: ""
    });
    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);

    const handleLoginClick = () => {
        setShowModal(true);
    };

    const handleCloseModal = () => {
        setShowModal(false);
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) newErrors.name = "Name is required";
        if (!formData.phone.trim()) newErrors.phone = "Phone is required";
        if (!formData.email.trim()) newErrors.email = "Email is required";
        if (!formData.password) newErrors.password = "Password is required";
        if (!formData.confirmPassword) newErrors.confirmPassword = "Please confirm your password";

        if (formData.phone.trim() && !/^\d{10}$/.test(formData.phone)) {
            newErrors.phone = "Phone must be 10 digits";
        }

        if (formData.email.trim() && !/^\S+@\S+\.\S+$/.test(formData.email)) {
            newErrors.email = "Email is invalid";
        }

        if (formData.password && formData.password.length < 6) {
            newErrors.password = "Password must be at least 6 characters";
        }

        if (formData.password && formData.confirmPassword && formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = "Passwords do not match";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name === "phone") {
            const numericValue = value.replace(/\D/g, '').slice(0, 10);
            setFormData(prev => ({ ...prev, [name]: numericValue }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: "" }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            toast.error("Please fill all required fields correctly", {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
            });
            return;
        }

        setIsLoading(true);

        try {
            const userData = {
                name: formData.name,
                phone: formData.phone,
                email: formData.email,
                password: formData.password
            };

            const response = await registerUser(userData);

            toast.success("Registration successful! You can now login.", {
                position: "top-right",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
            });

            setTimeout(() => {
                setFormData({
                    name: "",
                    phone: "",
                    email: "",
                    password: "",
                    confirmPassword: ""
                });
                navigate('/');
            }, 2000);



        } catch (error) {
            console.error("Registration failed:", error);

            let errorMessage = "Registration failed. Please try again.";
            if (error.response) {
                if (error.response.data && error.response.data.message) {
                    errorMessage = error.response.data.message;
                } else if (error.response.status === 400) {
                    errorMessage = "Invalid data provided";
                } else if (error.response.status === 409) {
                    errorMessage = "User already exists with this email/phone";
                }
            }

            toast.error(errorMessage, {
                position: "top-right",
                autoClose: 5000,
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

    return (
        <div className="sign-body">
            <section className="sign-hero">
                <div className="sign-logo"></div>
                <div className="sign-hero-content">
                    <h1>Begin Your Wellness Journey</h1>
                    <p>
                        Join our community to access authentic Ayurvedic remedies, expert
                        consultations, and personalized wellness plans.
                    </p>

                    <ul className="sign-benefits">
                        <li>
                            <i className="fas fa-check-circle"></i> 100% Natural & Herbal
                            Products
                        </li>
                        <li>
                            <i className="fas fa-check-circle"></i> Certified Ayurvedic
                            Practitioners
                        </li>
                        <li>
                            <i className="fas fa-check-circle"></i> Free Delivery on Orders Over
                            ₹999
                        </li>
                    </ul>
                </div>
            </section>

            <section className="sign-form-container">
                <div className="sign-form-header">
                    <h2>Create Account</h2>
                    <p>
                        Join RISHIVALLY Herbals today to access your personalized wellness
                        dashboard
                    </p>
                </div>

                <form id="signupForm" onSubmit={handleSubmit}>
                    <div className="sign-form-group">
                        <label htmlFor="name">Full Name <span className="sign-required">*</span></label>
                        <div className="sign-input-wrapper">
                            <i className="fas fa-user sign-input-icon"></i>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter your full name"
                                className={errors.name ? "sign-error-input" : ""}
                            />
                        </div>
                        {errors.name && <span className="sign-error-text">{errors.name}</span>}
                    </div>

                    <div className="sign-form-group">
                        <label htmlFor="email">Email Address <span className="sign-required">*</span></label>
                        <div className="sign-input-wrapper">
                            <i className="fas fa-envelope sign-input-icon"></i>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter your email"
                                className={errors.email ? "sign-error-input" : ""}
                            />
                        </div>
                        {errors.email && <span className="sign-error-text">{errors.email}</span>}
                    </div>

                    <div className="sign-form-group">
                        <label htmlFor="phone">Phone Number <span className="sign-required">*</span></label>
                        <div className="sign-input-wrapper">
                            <i className="fas fa-phone sign-input-icon"></i>
                            <input
                                type="tel"
                                id="phone"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="Enter 10-digit mobile number"
                                maxLength="10"
                                className={errors.phone ? "sign-error-input" : ""}
                            />
                        </div>
                        {errors.phone && <span className="sign-error-text">{errors.phone}</span>}
                    </div>

                    <div className="sign-form-group">
                        <label htmlFor="password">Password <span className="sign-required">*</span></label>
                        <div className="sign-input-wrapper">
                            <i className="fas fa-lock sign-input-icon"></i>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Create password (min 6 characters)"
                                className={errors.password ? "sign-error-input" : ""}
                            />
                        </div>
                        {errors.password && <span className="sign-error-text">{errors.password}</span>}
                    </div>

                    <div className="sign-form-group">
                        <label htmlFor="confirmPassword">Confirm Password <span className="sign-required">*</span></label>
                        <div className="sign-input-wrapper">
                            <i className="fas fa-lock sign-input-icon"></i>
                            <input
                                type="password"
                                id="confirmPassword"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                placeholder="Re-enter your password"
                                className={errors.confirmPassword ? "sign-error-input" : ""}
                            />
                        </div>
                        {errors.confirmPassword && <span className="sign-error-text">{errors.confirmPassword}</span>}
                    </div>

                    <button
                        type="submit"
                        className="sign-btn"
                        disabled={isLoading}
                    >
                        {isLoading ? "Creating Account..." : "Create Account"}
                    </button>
                </form>

                <div className="sign-login-link">
                    Already have an account? <a href="#" onClick={handleLoginClick}>Login</a>
                </div>
                {showModal && (
                    <div className="modal">
                        <div className="modal-content">
                            <button onClick={handleCloseModal}>Close</button>
                            <Login />
                        </div>
                    </div>
                )}

                <div className="sign-terms">
                    By creating an account, you agree to our{" "}
                    <Link to="/terms-conditions">Terms of Service</Link> and{" "}
                    <Link to="/privacy-policy">Privacy Policy</Link>.
                </div>
            </section>
        </div>
    );
};

export default SignUp;