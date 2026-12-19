import React, { useState } from 'react';
import doctorImg from '../../src/img/doctorImg.png';
import {
    IoShareSocial,
    IoLogoTwitter,
    IoLogoFacebook,
    IoLogoGoogle,
    IoLogoInstagram,
} from 'react-icons/io5';
import HealthcareDiscount from './HealthcareDiscount';
import { IoCall } from "react-icons/io5";

const FloatingButton = () => {
    const [showPopup, setShowPopup] = useState(false);

    return (
        <>
            <div className="fab-container-doc">
                {/* <button className="fab-button-doc" onClick={() => setShowPopup(true)}>
                    <img src={doctorImg} alt="Doctor Icon" className="fab-icon-doc" />
                </button> */}

                <div className="share-wrapper-doc">
                    {/* <button className="fab-button-doc">
                        <IoShareSocial size={24} color="black" />
                    </button> */}

                    <nav className="social">
                        <ul>
                            {/* <li className="facebook">
                                <a href="tel:+917321903555" target="_blank" rel="noopener noreferrer">
                                    7321903555 <IoCall size={15} />
                                </a>

                            </li> */}
                            {/* <li className="instagram">
                                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                                    Instagram
                                    <IoLogoInstagram size={20} />

                                </a>
                            </li> */}
                        </ul>
                    </nav>


                </div>
            </div>

            {/* {showPopup && <HealthcareDiscount onClose={() => setShowPopup(false)} />} */}
        </>
    );
};

export default FloatingButton;
