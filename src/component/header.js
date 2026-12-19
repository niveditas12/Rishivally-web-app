import React, { useState, useContext, useEffect, useRef } from 'react';
import Marquee from "react-fast-marquee";
import logo from '../../src/img/Logo-transparent.png';
import { RiArrowDropDownLine } from "react-icons/ri";
import { RxCross2 } from 'react-icons/rx';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ImLeaf } from "react-icons/im";
import { BiSolidInjection } from "react-icons/bi";
import { IoSparkles } from "react-icons/io5";
import { TbReportMoney } from "react-icons/tb";
import { GiMedicines } from "react-icons/gi";
import Cart from './Cart';
import Login from './Login';
import { getStaticContent } from '../API/Api';
import { MdOutlineLogin } from "react-icons/md";
import { RiAdminLine } from "react-icons/ri";
import { useAuth } from '../context/AuthContext';
import { WishlistContext } from './WishlistContext ';
import { CartContext } from './CartContext ';
import { MdOutlineSpaceDashboard } from "react-icons/md";
import { BiLogOut } from "react-icons/bi";
import { FaFileDownload } from "react-icons/fa";
import { IoSearchOutline } from "react-icons/io5";
// import { FaUserDoctor } from "react-icons/fa6";
import { IoIosLeaf } from "react-icons/io";
// import DoctorPopUp from './DoctorPopUp';

const Header = () => {
    const { itemCount } = useContext(CartContext);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
    const dropdownRef = useRef(null);
    const sidebarRef = useRef(null);
    const searchInputRef = useRef(null);
    const { wishlist } = useContext(WishlistContext);
    const { cart } = useContext(CartContext);
    const [siteLogo, setSiteLogo] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [hideMarquee, setHideMarquee] = useState(false);
    const lastScrollTop = useRef(0);
    const { isAuthenticated, logout } = useAuth();
    const sidebarTimeoutRef = useRef(null);
    const location = useLocation();
    const navigate = useNavigate();
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    // const [isDoctorPopupOpen, setIsDoctorPopupOpen] = useState(false);

    const activeStyle = {
        color: ' rgb(255, 215, 0)',
        fontWeight: 'bold',
        position: 'relative'
    };

    const activeAfterStyle = {
        content: '""',
        display: 'block',
        width: '100%',
        height: '2px',
        backgroundColor: '#FFD700',
        position: 'absolute',
        bottom: '-4px',
        left: 0
    };

    useEffect(() => {
        const handleScroll = () => {
            const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
            if (currentScroll > lastScrollTop.current) {
                setHideMarquee(true);
            } else {
                setHideMarquee(false);
            }
            lastScrollTop.current = currentScroll <= 0 ? 0 : currentScroll;
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleDropdown = () => {
        setIsDropdownOpen(prevState => !prevState);
    };

    // const toggleDoctorPopup = () => {
    //     setIsDoctorPopupOpen(prev => !prev);
    // };

    const toggleSidebar = () => {
        setIsSidebarOpen(prevState => !prevState);
        if (sidebarTimeoutRef.current) {
            clearTimeout(sidebarTimeoutRef.current);
            sidebarTimeoutRef.current = null;
        }

        if (!isSidebarOpen && window.innerWidth < 992) {
            sidebarTimeoutRef.current = setTimeout(() => {
                setIsSidebarOpen(false);
            }, 5000);
        }
    };

    useEffect(() => {
        if (!isSidebarOpen || window.innerWidth >= 992) return;

        const resetSidebarTimeout = () => {
            if (sidebarTimeoutRef.current) {
                clearTimeout(sidebarTimeoutRef.current);
            }
            sidebarTimeoutRef.current = setTimeout(() => {
                setIsSidebarOpen(false);
            }, 5000);
        };

        resetSidebarTimeout();

        const events = ['mousedown', 'touchstart', 'scroll', 'keydown'];
        events.forEach(event => {
            window.addEventListener(event, resetSidebarTimeout);
        });

        return () => {
            if (sidebarTimeoutRef.current) {
                clearTimeout(sidebarTimeoutRef.current);
            }
            events.forEach(event => {
                window.removeEventListener(event, resetSidebarTimeout);
            });
        };
    }, [isSidebarOpen]);

    const toggleCart = (e) => {
        e?.preventDefault();
        setIsCartOpen(prev => !prev);
    };

    const toggleSearch = () => {
        setIsSearchOpen(prev => !prev);
        if (!isSearchOpen) {
            // Focus on search input when opening
            setTimeout(() => {
                if (searchInputRef.current) {
                    searchInputRef.current.focus();
                }
            }, 100);
        }
    };

   const handleSearchSubmit = (e) => {
  e.preventDefault();
  if (searchQuery.trim()) {
    navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
    setIsSearchOpen(false);
    setSearchQuery('');
  }
};

    const openLoginModal = () => {
        setIsLoginModalOpen(true);
    };

    const closeLoginModal = () => {
        setIsLoginModalOpen(false);
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await getStaticContent();
                if (response.data && response.data.logo) {
                    setSiteLogo(response.data.logo);
                }
                setLoading(false);
            } catch (err) {
                console.error("Failed to fetch logo:", err);
                setError(err.message);
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                if (!event.target.closest('.dropdown-item')) {
                    setIsDropdownOpen(false);
                }
            }
            if (isSidebarOpen && sidebarRef.current && !sidebarRef.current.contains(event.target)) {
                setIsSidebarOpen(false);
            }
            if (isSearchOpen && !event.target.closest('.search-popup')) {
                setIsSearchOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isSidebarOpen, isSearchOpen]);

    return (
        <>
            <div className={`header-marquee-wrapper ${hideMarquee ? 'hide' : ''}`}>
                <Marquee
                    speed={40}
                    pauseOnHover={true}
                    gradient={false}
                    className="header-marquee"
                >
                    <span><ImLeaf /> Your Ayurvedic journey made easy <ImLeaf /></span>
                    <span><IoSparkles /> Shop with Confidence <IoSparkles /></span>
                    <span><GiMedicines /> Free Shipping & Easy Returns <GiMedicines /></span>
                    <span><BiSolidInjection /> Your Health, Our Promise <BiSolidInjection /></span>
                    <span><TbReportMoney /> Wellness Delivered to your doorstep <TbReportMoney /></span>
                </Marquee>
            </div>

            {isSidebarOpen && <div className="overlayss" onClick={toggleSidebar}></div>}
            {isCartOpen && <div className="overlayss" onClick={toggleCart}></div>}
            {isSearchOpen && <div className="overlayss" onClick={toggleSearch}></div>}

            <header className={`header custom-main-padding d-flex flex-wrap align-items-center ${hideMarquee ? 'no-marquee' : ''}`}
                data-page="home"
                data-overlay="true"
            >
                <div className="container d-flex flex-xl-nowrap align-items-center custom-header-space">
                    <div className="brand header_logo d-flex align-items-center">
                        <span className="logo">
                            <NavLink to="/">
                                <img
                                    src={siteLogo || logo}
                                    alt="Logo"
                                    loading="lazy"
                                />
                            </NavLink>
                        </span>
                    </div>

                    <nav className={`header_nav ${isSidebarOpen ? 'active' : ''}`} ref={sidebarRef}>
                        <ul className="header_nav-list">
                            <li className="header_nav-list_item dropdown">
                                <NavLink
                                    className="nav-link dropdown-toggle d-inline-flex align-items-center"
                                    to="/"
                                    style={({ isActive }) => isActive ? activeStyle : undefined}
                                    onClick={toggleSidebar}
                                >
                                    Home
                                    {location.pathname === '/' && <span style={activeAfterStyle}></span>}
                                </NavLink>
                            </li>
                            <li className="header_nav-list_item dropdown">
                                <NavLink
                                    className="nav-link dropdown-toggle d-inline-flex align-items-center"
                                    to="/shop"
                                    style={({ isActive }) => isActive ? activeStyle : undefined}
                                    onClick={toggleSidebar}
                                >
                                    Shop
                                    {location.pathname.startsWith('/shop') && <span style={activeAfterStyle}></span>}
                                </NavLink>
                            </li>
                            <li className="header_nav-list_item dropdown">
                                <NavLink
                                    className="nav-link dropdown-toggle d-inline-flex align-items-center"
                                    to="/about"
                                    style={({ isActive }) => isActive ? activeStyle : undefined}
                                    onClick={toggleSidebar}
                                >
                                    About
                                    {location.pathname.startsWith('/about') && <span style={activeAfterStyle}></span>}
                                </NavLink>
                            </li>
                            <li className="header_nav-list_item dropdown">
                                <NavLink
                                    className="nav-link dropdown-toggle d-inline-flex align-items-center"
                                    to="/history-ayurveda"
                                    style={({ isActive }) => isActive ? activeStyle : undefined}
                                    onClick={toggleSidebar}
                                >
                                    History of Ayurveda
                                    {location.pathname.startsWith('/history-ayurveda') && <span style={activeAfterStyle}></span>}
                                </NavLink>
                            </li>
                            <li className="header_nav-list_item dropdown">
                                <NavLink
                                    className="nav-link dropdown-toggle d-inline-flex align-items-center"
                                    to="/blogs"
                                    style={({ isActive }) => isActive ? activeStyle : undefined}
                                    onClick={toggleSidebar}
                                >
                                    Blogs
                                    {location.pathname.startsWith('/blogs') && <span style={activeAfterStyle}></span>}
                                </NavLink>
                            </li>
                            <li className="header_nav-list_item dropdown">
                                <NavLink
                                    className="nav-link dropdown-toggle d-inline-flex align-items-center"
                                    to="/faq"
                                    style={({ isActive }) => isActive ? activeStyle : undefined}
                                    onClick={toggleSidebar}
                                >
                                    FAQs
                                    {location.pathname.startsWith('/faq') && <span style={activeAfterStyle}></span>}
                                </NavLink>
                            </li>
                            <li className="header_nav-list_item dropdown">
                                <NavLink
                                    className="nav-link dropdown-toggle d-inline-flex align-items-center"
                                    to="/contact"
                                    style={({ isActive }) => isActive ? activeStyle : undefined}
                                    onClick={toggleSidebar}
                                >
                                    Contact
                                    {location.pathname.startsWith('/contact') && <span style={activeAfterStyle}></span>}
                                </NavLink>
                            </li>
                            <ul className="mobile-only">
                                {isAuthenticated ? (
                                    <>
                                        <li className="list-item nav-item">
                                            <NavLink
                                                className="dropdown-item"
                                                to="/account"
                                                style={({ isActive }) => isActive ? { color: '#FFD700' } : undefined}
                                                onClick={toggleSidebar}
                                            >
                                                <MdOutlineSpaceDashboard className='button-login' />
                                                Dashboard
                                            </NavLink>
                                        </li>
                                        <li className="list-item nav-item">
                                            <button className="dropdown-item" onClick={logout}>
                                                <BiLogOut className='button-login' />
                                                Logout
                                            </button>
                                        </li>
                                    </>
                                ) : (
                                    <>
                                        <li className="list-item nav-item">
                                            <NavLink
                                                className="dropdown-item"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    openLoginModal();
                                                }}
                                                style={({ isActive }) => isActive ? { color: '#FFD700' } : undefined}

                                            >
                                                <MdOutlineLogin className='button-login' />
                                                Login
                                            </NavLink>
                                        </li>
                                        <li className="list-item nav-item">
                                            <NavLink
                                                className="dropdown-item"
                                                to="/sign-up"
                                                style={({ isActive }) => isActive ? { color: '#FFD700' } : undefined}
                                                onClick={toggleSidebar}
                                            >
                                                <RiAdminLine className='button-login' />
                                                Signup
                                            </NavLink>
                                        </li>
                                    </>
                                )}
                            </ul>
                        </ul>
                    </nav>
                    <span className="header_trigger d-inline-flex d-xl-none flex-column justify-content-between"
                        onClick={toggleSidebar}>
                        {!isSidebarOpen ? (
                            <>
                                <span className="line line--short"></span>
                                <span className="line line"></span>
                                <span className="line line--short"></span>
                                <span className="line line"></span>
                            </>
                        ) : (
                            <RxCross2 className="cross-icon" />
                        )}
                    </span>

                    <div className="header_user d-flex justify-content-end align-items-center">
                        <span className="header_user-action header_user-actions d-inline-flex align-items-center justify-content-center d-none d-md-inline-flex"
                            style={{ background: 'none', whiteSpace: 'nowrap', cursor: 'default' }}
                            onClick={toggleDropdown}
                            ref={dropdownRef}>
                            My Account
                        </span>
                        <RiArrowDropDownLine className="dropicon d-inline-flex d-none d-md-inline-flex"
                            style={{ marginLeft: '5px', whiteSpace: 'nowrap', cursor: 'pointer', color: 'black' }}
                            onClick={toggleDropdown}
                            ref={dropdownRef} />

                        {isDropdownOpen && (
                            <div className="dropdown-menu">
                                <ul className="dropdown-list" style={{ color: 'black' }}>
                                    {isAuthenticated ? (
                                        <>
                                            <li className="list-item nav-item">
                                                <NavLink
                                                    className="dropdown-item"
                                                    to="/account"
                                                    style={({ isActive }) => isActive ? { color: '#FFD700' } : undefined}
                                                >
                                                    <MdOutlineSpaceDashboard className='button-login' /> Dashboard
                                                </NavLink>
                                            </li>
                                            <li className="list-item nav-item">
                                                <button className="dropdown-item" onClick={logout}>
                                                    <BiLogOut className='button-login' /> Logout
                                                </button>
                                            </li>
                                        </>
                                    ) : (
                                        <>
                                            <li className="list-item nav-item">
                                                <NavLink
                                                    className="dropdown-item"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        openLoginModal();
                                                    }}
                                                    style={({ isActive }) => isActive ? { color: '#FFD700' } : undefined}
                                                >
                                                    <MdOutlineLogin className='button-login' />
                                                    Login
                                                </NavLink>
                                            </li>
                                            <li className="list-item nav-item">
                                                <NavLink
                                                    className="dropdown-item"
                                                    to="/sign-up"
                                                    style={({ isActive }) => isActive ? { color: '#FFD700' } : undefined}
                                                >
                                                    <RiAdminLine className='button-login' />
                                                    Signup
                                                </NavLink>
                                            </li>
                                        </>
                                    )}
                                </ul>
                            </div>
                        )}
                        <div className="header-icons-container d-flex align-items-center">
                            <NavLink
                                className="header_user-action header-icon d-inline-flex align-items-center justify-content-center position-relative"
                                to="/wishlist"
                                style={({ isActive }) => isActive ? { color: '' } : undefined}
                            >
                                <i className={`icon-heart ${wishlist.length > 0 ? 'filled' : ''}`}></i>
                                {wishlist.length > 0 && (
                                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                                        {wishlist.length}
                                    </span>
                                )}
                            </NavLink>

                            <a
                                className="header_user-action header-icon d-inline-flex align-items-center justify-content-center position-relative"
                                href="#"
                                onClick={toggleCart}
                            >
                                <i className="icon-basket"></i>
                                {itemCount > 0 && (
                                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                                        {itemCount}
                                    </span>
                                )}
                            </a>
                            <a
                                href="#"
                                className="header_user-action header-icon d-inline-flex align-items-center justify-content-center position-relative"
                                onClick={(e) => {
                                    e.preventDefault();
                                    toggleSearch();
                                }}
                            >
                                <IoSearchOutline />
                            </a>
                            {/* <a
                                href="#"
                                className="header_user-action header-icon d-inline-flex align-items-center justify-content-center position-relative"
                                onClick={(e) => {
                                    e.preventDefault();
                                    toggleDoctorPopup();
                                }}
                            >
                                <FaUserDoctor />
                            </a> */}

                            <a
                                href="https://www.rishivallyherbals.com/Rishi_Visual_Aid.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="download-pdf-btn header-icon download-space header_user-actions d-inline-flex align-items-center justify-content-center position-relative"
                            >
                                <FaFileDownload />
                                <div className='download-hover'>
                                    <span className="download-text">Download Now</span>
                                </div>
                            </a>
                        </div>
                    </div>
                </div>
            </header>

            {/* Search Popup */}
            <div className={`search-popup ${isSearchOpen ? 'open' : ''}`}>
                <div className="search-popup-content">
                    <form onSubmit={handleSearchSubmit} className="search-form">
                        <div className="input-wrapper">
                            <IoIosLeaf className="input-icon" />
                            <input
                                type="text"
                                placeholder="Search products..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                ref={searchInputRef}
                                className="search-input"
                            />
                        </div>
                        <button type="submit" className="search-submit">
                            <IoSearchOutline />
                        </button>
                    </form>

                    <button className="search-close" onClick={toggleSearch}>
                        <RxCross2 />
                    </button>
                </div>
            </div>

            <div className={`cart-sidebar ${isCartOpen ? 'open' : ''}`}>
                <Cart isOpen={isCartOpen} onClose={toggleCart} />
            </div>

            {isLoginModalOpen && <Login onClose={closeLoginModal} />}
            {/* {isDoctorPopupOpen && (
                <DoctorPopUp
                    isOpen={isDoctorPopupOpen}
                    onClose={toggleDoctorPopup}
                />
            )} */}

        </>
    );
};

export default Header;