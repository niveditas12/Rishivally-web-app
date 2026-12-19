import React, { useState } from 'react';
import '../../src/styles/HealthcareDiscount.css';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { createEnquiryCall } from '../API/Api';

const HealthcareDiscount = ({ onClose }) => {
    const [showCopyMessage, setShowCopyMessage] = useState(false);
    const [phoneNumber, setPhoneNumber] = useState('');

    const copyToClipboard = () => {
        const text = 'RISHIVALLYFIRST';
        navigator.clipboard.writeText(text).then(() => {
            setShowCopyMessage(true);
            setTimeout(() => setShowCopyMessage(false), 2000);
        });
    };

    const handlePhoneChange = (e) => {
        const value = e.target.value.replace(/\D/g, '');
        setPhoneNumber(value);
    };

   const handleSubmit = async () => {
    if (phoneNumber.length !== 10) {
        toast.error('Please enter a valid 10-digit phone number');
        return;
    }

    const enquiryData = {
        phone: phoneNumber,
        discount_code: 'RISHIVALLYFIRST',
    };

    try {
        const response = await createEnquiryCall(enquiryData);

        if (response.status === true) {
            toast.success('Phone number validated. Discount applied!');
            setPhoneNumber('');
        } else {
            toast.error(response.message || 'Something went wrong. Please try again.');
        }
    } catch (error) {
        console.error("Error occurred:", error); 
        toast.error('An error occurred. Please try again later.');
    }
};


    return (
        <div className="popup-overlay consult-doctor">
            <div className="container">
                <button className="close-button" onClick={onClose}>×</button>

                <div className="discount-text">
                    We've got a <span className="highlight">10% discount</span> just for you on orders above ₹2500.
                </div>

                <div className="code-box" onClick={copyToClipboard}>
                    Use Code: RISHIVALLYFIRST
                </div>
                <div className={`copy-message ${showCopyMessage ? 'visible' : ''}`}>
                    Code copied to clipboard!
                </div>

                <div className="signup-text">Sign up to book a free consultation.</div>

                <div className="healthcare">HEALTH CARE ONLINE</div>
                <div className="call">CALL</div>

                <div className="input-group">
                    <span className="input-icon">📱</span>
                    <input
                        type="tel"
                        className="phone-input"
                        placeholder="Enter your phone number"
                        value={phoneNumber}
                        onChange={handlePhoneChange}
                        maxLength={10}
                    />
                </div>

                <button className="btn" onClick={handleSubmit}>GET DISCOUNT</button>

                <div className="coupon-text">USE THE COUPON CODE</div>
            </div>
        </div>
    );
};

export default HealthcareDiscount;
