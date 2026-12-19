import React, { useContext } from 'react';
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import Slider from "react-slick";
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { WishlistContext } from './WishlistContext ';
import { CartContext } from './CartContext ';

const Product = ({ products, title , description }) => {
    const navigate = useNavigate();
    const { addToWishlist, removeFromWishlist, isInWishlist } = useContext(WishlistContext);
    const { addToCart, addingIds } = useContext(CartContext);

    const handleWishlistClick = (product, e) => {
        e.preventDefault();
        if (isInWishlist(product.id)) {
            removeFromWishlist(product.id);
            toast.info(`${product.name} removed from wishlist!`, {
                position: "top-right",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
            });
        } else {
            addToWishlist(product);
            toast.success(`${product.name} added to wishlist!`, {
                position: "top-right",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
            });
        }
    };

    const handleAddToCart = (product, e) => {
        e.preventDefault();
        e.stopPropagation();
    
        if (addingIds && addingIds.has && addingIds.has(product.id)) return;
        
        addToCart(product);
        toast.success(`${product.name} added to cart!`, {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
        });
    };

    const renderRatingStars = (rating = 0) => {
        const stars = [];
        for (let i = 1; i <= 5; i++) {
            stars.push(
                <li className="main_rating-stars_star" key={i}>
                    <i className={i <= rating ? "icon-star_fill" : "icon-star"}></i>
                </li>
            );
        }
        return stars;
    };

    const carouselSettings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 4,
        arrows: true,
        autoplay: true,
        autoplaySpeed: 3000,
        appendDots: (dots) => (
            <div style={{ background: "transparent" }}>
                <ul style={{ margin: "0", padding: "0", transform: 'scale(1.5)', paddingTop: '10%' }}>{dots}</ul>
            </div>
        ),
        prevArrow: (
            <div
                style={{
                    position: 'absolute',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    zIndex: 10,
                    cursor: 'pointer',
                }}
            >
                <FaChevronLeft style={{ fontSize: '20px', color: '#000' }} />
            </div>
        ),
        nextArrow: (
            <div
                style={{
                    position: 'absolute',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    zIndex: 10,
                    cursor: 'pointer',
                }}
            >
                <FaChevronRight style={{ fontSize: '20px', color: '#000' }} />
            </div>
        ),
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 3,
                },
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
                },
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                },
            },
        ],
    };

    return (
        <div>
            <ToastContainer
                position="top-right"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
            />
            <section className="popular section">
                <div className="container section--nopb">
                    <div className="popular_header custom-main-padding">
                        <h2 className="popular_header-title h1">{title}</h2>
                        {description && (
                            <p className="popular_header-text p1">
                                {description}
                            </p>
                        )}
                    </div>
                    <div className='custom-main-padding'>
                        {products.length > 0 ? (
                            <Slider {...carouselSettings}>
                                {products.map((product) => (
                                    <div className="popular_slider-slide swiper-slide" key={product.id}>
                                        <div className="wrapper d-flex flex-column">
                                            <div className="media">
                                                {product.discount && (
                                                    <span className="sale d-flex align-items-center justify-content-center">
                                                        {product.discount}
                                                    </span>
                                                )}
                                                <div className="overlay d-flex flex-column align-items-center justify-content-center">
                                                    <ul className="action d-flex align-items-center justify-content-center">
                                                        <li className="list-item">
                                                            <a
                                                                className="action_link d-flex align-items-center justify-content-center"
                                                                href="#"
                                                                onClick={(e) => handleAddToCart(product, e)}
                                                            >
                                                                <i className="icon-basket"></i>
                                                            </a>
                                                        </li>
                                                        <li className="list-item">
                                                            <a
                                                                className={`action_link d-flex align-items-center justify-content-center ${isInWishlist(product.id) ? 'wishlist-active' : ''}`}
                                                                href="#"
                                                                onClick={(e) => handleWishlistClick(product, e)}
                                                                data-role="wishlist"
                                                            >
                                                                <i className={`icon-heart ${isInWishlist(product.id) ? 'filled' : ''}`}></i>
                                                            </a>
                                                        </li>
                                                        <li className="list-item">
                                                            <a
                                                                className="action_link d-flex align-items-center justify-content-center"
                                                                href="#"
                                                                onClick={() => navigate(`/product/${product.slug || product.id}`)}
                                                                data-trigger="view"
                                                            >
                                                                <i className="icon-eye"></i>
                                                            </a>
                                                        </li>
                                                    </ul>
                                                </div>
                                                <picture>
                                                    <img
                                                        src={product.default_image || product.image || "default-product-image.jpg"}
                                                        alt={product.name}
                                                        className="img-fluid"
                                                        loading="lazy"
                                                    />
                                                </picture>
                                            </div>
                                            <div className="main d-flex flex-column">
                                                <div className="main_rating">
                                                    <ul className="main_rating-stars d-flex align-items-center accent">
                                                        {renderRatingStars(product.rating || 0)}
                                                    </ul>
                                                </div>
                                                <a
                                                    className="main_title"
                                                    href={`/product/${product.slug || product.id}`}
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        navigate(`/product/${product.slug || product.id}`);
                                                    }}
                                                >
                                                    {product.name}
                                                </a>
                                                <div className="main_price">
                                                    {product.sale_price && product.sale_price < product.price ? (
                                                        <span className="price">
                                                            <del className="price price--old">₹{product.price}</del> ₹{product.sale_price}
                                                        </span>
                                                    ) : (
                                                        <span className="price">₹{product.price}</span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </Slider>
                        ) : (
                            <div className="text-center py-5">
                                <p>No products available at the moment.</p>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Product;