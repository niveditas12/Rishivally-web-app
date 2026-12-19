import React, { useEffect, useState } from 'react';
import logo from '../../src/img/logoupdated.png';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { getCategories } from '../API/Api';
import { FaChevronUp, FaWhatsapp, FaPhone } from "react-icons/fa";
import { FaYoutube, FaUserDoctor } from "react-icons/fa6";
import '../styles/Footer.css';
import { FaInstagram, FaFacebook } from "react-icons/fa";
import DoctorPopUp from './DoctorPopUp';

const Footer = () => {
    const [categories, setCategories] = useState([]);
    const [error, setError] = useState(null);
    const navigate = useNavigate();
    const location = useLocation();
    const [isVisible, setIsVisible] = useState(false);
    const [isFloatingButtonsVisible, setIsFloatingButtonsVisible] = useState(true);
    const [isDoctorPopupOpen, setIsDoctorPopupOpen] = useState(false);
    const isHomePage = location.pathname === '/';


    const toggleDoctorPopup = () => {
        setIsDoctorPopupOpen(!isDoctorPopupOpen);
    };

    const handleScroll = () => {
        const scrolled = document.documentElement.scrollTop;
        if (scrolled > 300) {
            setIsVisible(true);
        } else {
            setIsVisible(false);
        }
    };

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await getCategories();
                if (response.status) {
                    // Limit to maximum 9 categories
                    setCategories(response.data.slice(0, 9));
                } else {
                    setError("No categories found.");
                }
            } catch (err) {
                console.error("Failed to fetch categories:", err);
                setError("Failed to load categories. Please try again later.");
            }
        };
        fetchCategories();

        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const handleCategoryClick = (categorySlug) => {
        navigate(`/shop?category=${categorySlug}`);
    };

    return (
        <>
            {/* {isVisible && (
                <button
                    onClick={scrollToTop}
                    className="scroll-to-top-btn"
                >
                    <FaChevronUp />
                </button>
            )} */}

            {/* Only show floating buttons on home page */}



            {isHomePage && isFloatingButtonsVisible && (
                <div className="floating-buttons-right">

                    <a
                        href="https://www.instagram.com/herbalsrishivally/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="floating-button instagram-button"
                    >
                        <FaInstagram className="button-icon" />
                        <span className="button-text">Instagram</span>
                    </a>
                    <a
                        href="https://www.facebook.com/share/1Bg1aT4foB/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="floating-button facebook-button"
                    >
                        <FaFacebook className="button-icon" />
                        <span className="button-text">Facebook</span>
                    </a>
                    <a
                        href="https://www.youtube.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="floating-button youtube-button"
                    >
                        <FaYoutube className="button-icon" />
                        <span className="button-text">YouTube</span>
                    </a>

                </div>
            )}
            <div className="floating-doctor-container" onClick={toggleDoctorPopup}>
                <div className="doctor-text-bubble">
                    How may I help you?
                </div>
                <div className="floating-doctor-button">
                    <FaUserDoctor className="doctor-icon" />
                </div>
            </div>

            {/* Doctor Popup */}
            {isDoctorPopupOpen && (
                <DoctorPopUp
                    isOpen={isDoctorPopupOpen}
                    onClose={toggleDoctorPopup}
                />
            )}
            <footer className="footer">
                <div className="footer_main section">
                    <div className="container d-flex flex-column flex-md-row flex-wrap flex-xl-nowrap justify-content-xl-between">
                        <div className="footer_main-about  custom-main-padding footer_main-block col-md-3">
                            <a className="brand footer_main-about_brand d-flex align-items-center" href="">
                                <span className="logo footer_space">
                                    <img
                                        src={logo}
                                        alt="Hero Image"
                                        className="img-fluid"
                                        loading="lazy"
                                    />
                                </span>
                            </a>
                            <div className="footer_main-about_wrapper">
                                <p className="text">
                                    Rediscover vitality, the natural way.
                                    Experience wellness rooted in tradition and science.
                                </p>
                                <ul className="socials d-flex align-items-center accent">
                                    <li className="list-item">
                                        <a
                                            className="link"
                                            href="https://www.facebook.com/share/1Bg1aT4foB/"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <i className="icon-facebook icon"></i>
                                        </a>
                                    </li>
                                    <li className="list-item">
                                        <a
                                            className="link"
                                            href="https://www.instagram.com/herbalsrishivally/"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <i className="icon-instagram icon"></i>
                                        </a>
                                    </li>
                                    <li className="list-item">
                                        <a
                                            className="link"
                                            href="https://youtube.com/"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <FaYoutube />
                                        </a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="footer_main-contacts custom-main-padding footer_main-block col-md-4">
                            <h4 className="footer_main-contacts_header footer_main-header">
                                Contacts information
                            </h4>
                            <ul className="footer_main-contacts_list">
                                <li className="list-item d-flex align-items-center">
                                    <span className="icon d-flex justify-content-center align-items-center">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-telephone-fill" viewBox="0 0 16 16">
                                            <path fillRule="evenodd" d="M1.885.511a1.745 1.745 0 0 1 2.61.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.68.68 0 0 0 .178.643l2.457 2.457a.68.68 0 0 0 .644.178l2.189-.547a1.75 1.75 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.6 18.6 0 0 1-7.01-4.42 18.6 18.6 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877z" />
                                        </svg>
                                    </span>
                                    <div className="wrapper d-flex flex-column">
                                        <a className="link" href="tel:+917321903555">
                                            +917321903555
                                        </a>
                                    </div>
                                </li>
                                <li className="list-item d-flex align-items-center">
                                    <span className="icons d-flex justify-content-center align-items-center">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-geo-alt-fill" viewBox="0 0 16 16">
                                            <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10m0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6" />
                                        </svg>
                                    </span>
                                    <div className="wrapper d-flex flex-column">
                                        <p>
                                            <strong>Head Office</strong>:<br />
                                            D-307, Sanmukh Apartment, Vejalpur,<br />
                                            Ahmedabad, Gujarat 380051
                                        </p>
                                        <p>
                                            <strong>Corporate Office</strong>:<br />
                                            4th floor, A-1 Building, Aarcharya Niketan,<br />
                                            Main Road, Mayur Vihar, Phase-1, New Delhi 110091
                                        </p>
                                        <p>
                                            <strong>Zonal Office</strong>:<br />
                                            101, Sonephul Residency,<br />
                                            Nalanda Colony, Patna, Bihar 800014 <br />
                                            <strong>Email Address</strong>:<br />

                                            shreerishivalleyherbals@gmail.com
                                        </p>
                                    </div>
                                </li>
                                <li className="list-item d-flex align-items-center">
                                    <span className="icon d-flex justify-content-center align-items-center">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-clock-fill" viewBox="0 0 16 16">
                                            <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z" />
                                        </svg>
                                    </span>
                                    <div className="wrapper d-flex flex-column">
                                        <span>11:00 am to 5:00 pm</span>
                                        <span>Monday to friday</span>
                                    </div>
                                </li>
                            </ul>
                        </div>
                        <div className="footer_main-nav custom-main-padding footer_main-block col-md-2">
                            <h4 className="footer_main-nav_header footer_main-header">
                                Quick Links
                            </h4>
                            <ul className="footer_main-nav_list d-flex flex-wrap flex-md-column">
                                <li className="list-item">
                                    <Link className="link d-inline-flex align-items-center" to="/shop">
                                        <i className="icon-caret_right accent icon"></i> Shop Now
                                    </Link>
                                </li>
                                <li className="list-item">
                                    <Link className="link d-inline-flex align-items-center" to="/about">
                                        <i className="icon-caret_right accent icon"></i> About Us
                                    </Link>
                                </li>
                                <li className="list-item">
                                    <Link className="link d-inline-flex align-items-center" to="/contact">
                                        <i className="icon-caret_right accent icon"></i> Contact Us
                                    </Link>
                                </li>
                                <li className="list-item">
                                    <Link className="link d-inline-flex align-items-center" to="/faq">
                                        <i className="icon-caret_right accent icon"></i> FAQs
                                    </Link>
                                </li>
                                <li className="list-item">
                                    <Link className="link d-inline-flex align-items-center" to="/blogs">
                                        <i className="icon-caret_right accent icon"></i> Blogs
                                    </Link>
                                </li>
                                <li className="list-item">
                                    <Link className="link d-inline-flex align-items-center" to="/privacy-policy">
                                        <i className="icon-caret_right accent icon"></i> Privacy Policy
                                    </Link>
                                </li>
                                <li className="list-item">
                                    <Link className="link d-inline-flex align-items-center" to="/terms-conditions">
                                        <i className="icon-caret_right accent icon"></i> Terms & Conditions
                                    </Link>
                                </li>
                            </ul>
                        </div>
                        <div className="footer_main-nav custom-main-padding footer_main-block col-md-3">
                            <h4 className="footer_main-nav_header footer_main-header">
                                Shop Categories
                            </h4>
                            <ul className="footer_main-nav_list d-flex flex-wrap flex-md-column">
                                {error ? (
                                    <li className="list-item">
                                        <span className="text-danger">{error}</span>
                                    </li>
                                ) : categories.length > 0 ? (
                                    categories.map((category) => (
                                        <li className="list-item" key={category.id}>
                                            <button
                                                className="link d-inline-flex align-items-center bg-transparent border-0 p-0"
                                                onClick={() => handleCategoryClick(category.slug)}
                                                style={{ cursor: 'pointer' }}
                                            >
                                                <i className="icon-caret_right accent icon"></i>
                                                {category.title.trim()}
                                            </button>
                                        </li>
                                    ))
                                ) : (
                                    <li className="list-item">
                                        <span>Loading categories...</span>
                                    </li>
                                )}
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="footer_secondary">
                    <div className="container custom-main-padding d-flex flex-column-reverse flex-md-row justify-content-center justify-content-md-between align-items-md-center">
                        <p className="footer_secondary-copyright ">
                            RishiVally Herbals <span className="linebreak"> @ All rights reserved <span id="currentYear"></span>2025</span>
                        </p>

                        <ul className="footer_secondary-list d-flex justify-content-center align-items-center">
                            <li className="list-item">
                                <span className="vector">
                                    <svg width="62" height="20" viewBox="0 0 62 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M40.3732 0.0307617C35.9754 0.0307617 32.0453 2.29548 32.0453 6.47972C32.0453 11.2783 39.0155 11.6097 39.0155 14.0203C39.0155 15.0354 37.8447 15.944 35.845 15.944C33.0071 15.944 30.886 14.6744 30.886 14.6744L29.9784 18.8967C29.9784 18.8967 32.4219 19.9692 35.6659 19.9692C40.4742 19.9692 44.2577 17.5932 44.2577 13.3375C44.2577 8.26694 37.2584 7.94535 37.2584 5.70787C37.2584 4.91274 38.2196 4.04153 40.2135 4.04153C42.4633 4.04153 44.2988 4.96487 44.2988 4.96487L45.187 0.886776C45.187 0.886776 43.1898 0.0307617 40.3732 0.0307617V0.0307617ZM0.137251 0.338543L0.0307617 0.954103C0.0307617 0.954103 1.88094 1.29052 3.54733 1.9616C5.69294 2.73113 5.84578 3.17912 6.20714 4.57052L10.1448 19.6518H15.4233L23.5552 0.338543H18.2888L13.0636 13.4697L10.9314 2.33912C10.7358 1.06523 9.74536 0.338543 8.53296 0.338543H0.137251V0.338543ZM25.6729 0.338543L21.5416 19.6518H26.5635L30.6803 0.338543H25.6729V0.338543ZM53.682 0.338543C52.471 0.338543 51.8294 0.982675 51.3586 2.10828L44.0011 19.6518H49.2675L50.2864 16.7279H56.7024L57.322 19.6518H61.9688L57.9149 0.338543H53.682V0.338543ZM54.3669 5.55638L55.9279 12.8037H51.7458L54.3669 5.55638V5.55638Z" fill="#1434CB" />
                                    </svg>
                                </span>
                            </li>
                            <li className="list-item">
                                <span className="vector">
                                    <svg width="49" height="30" viewBox="0 0 49 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <g clipPath="url(#clip0_276_198133)">
                                            <path fillRule="evenodd" clipRule="evenodd" d="M18.1489 26.7542H30.9958V3.20239H18.1489V26.7542Z" fill="#FF5F00" />
                                            <path fillRule="evenodd" clipRule="evenodd" d="M18.965 14.9784C18.965 10.2003 21.158 5.94476 24.5728 3.20246C22.0752 1.19661 18.9243 0 15.4992 0C7.39105 0 0.818359 6.70616 0.818359 14.9784C0.818359 23.2506 7.39105 29.9568 15.4992 29.9568C18.9243 29.9568 22.0752 28.7602 24.5728 26.7543C21.158 24.0116 18.965 19.7565 18.965 14.9784Z" fill="#EB001B" />
                                            <path fillRule="evenodd" clipRule="evenodd" d="M47.8693 24.26V23.6787H47.7204L47.5495 24.0786L47.3782 23.6787H47.2294V24.26H47.3342V23.8215L47.4949 24.1997H47.6038L47.7645 23.8206V24.26H47.8693ZM46.9268 24.26V23.7778H47.1176V23.6796H46.6323V23.7778H46.8228V24.26H46.9268ZM48.3277 14.9784C48.3277 23.2506 41.7546 29.9568 33.6468 29.9568C30.2218 29.9568 27.0704 28.7602 24.5732 26.7543C27.9881 24.012 30.181 19.7565 30.181 14.9784C30.181 10.2007 27.9881 5.94517 24.5732 3.20246C27.0704 1.19661 30.2218 0 33.6468 0C41.7546 0 48.3277 6.70616 48.3277 14.9784Z" fill="#F79E1B" />
                                        </g>
                                    </svg>
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>
            </footer>
        </>
    );
};

export default Footer;