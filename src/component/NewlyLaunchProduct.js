import React, { useEffect, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import Slider from "react-slick";
import { getNewlyLaunchedProducts } from "../API/Api";
import { useNavigate } from "react-router-dom";

const NewlyLaunchProduct = ({ title = "Newly Launched Products", description = "" }) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                const response = await getNewlyLaunchedProducts();
                setProducts(response.data || response || []);
            } catch (err) {
                console.error("Failed to fetch products:", err);
                setError("Failed to load products. Please try again later.");
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    const customCarouselSettings = {
        dots: true,
        infinite: products.length > 4,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 4,
        arrows: products.length > 4,
        autoplay: true,
        autoplaySpeed: 3000,
        appendDots: (dots) => (
            <div style={{ background: "transparent" }}>
                <ul style={{ margin: "0", padding: "0", transform: 'scale(1.5)', paddingTop: '8%' }}>
                    {dots}
                </ul>
            </div>
        ),
        prevArrow: (
            <div
                style={{
                    position: 'absolute',
                    top: '50%',
                    left: '-25px',
                    transform: 'translateY(-50%)',
                    zIndex: 10,
                    cursor: 'pointer',
                }}
            >
                {/* <FaChevronLeft style={{ fontSize: '20px', color: '#000' }} /> */}
            </div>
        ),
        nextArrow: (
            <div
                style={{
                    position: 'absolute',
                    top: '50%',
                    right: '-25px',
                    transform: 'translateY(-50%)',
                    zIndex: 10,
                    cursor: 'pointer',
                }}
            >
                {/* <FaChevronRight style={{ fontSize: '20px', color: '#000' }} /> */}
            </div>
        ),
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 3,
                    infinite: products.length > 3,
                    arrows: products.length > 3
                },
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
                    infinite: products.length > 2,
                    arrows: products.length > 2
                },
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    infinite: products.length > 1,
                    arrows: products.length > 1
                },
            },
        ],
    };

    const renderStars = (rating) => {
        const stars = [];
        const fullStars = Math.floor(rating || 0);
        const hasHalfStar = (rating || 0) % 1 >= 0.5;

        for (let i = 1; i <= 5; i++) {
            if (i <= fullStars) {
                stars.push(<li key={i} className="main_rating-stars_star"><i className="icon-star_fill"></i></li>);
            } else if (i === fullStars + 1 && hasHalfStar) {
                stars.push(<li key={i} className="main_rating-stars_star"><i className="icon-star_half"></i></li>);
            } else {
                stars.push(<li key={i} className="main_rating-stars_star"><i className="icon-star"></i></li>);
            }
        }
        return stars;
    };

    const calculateDiscountPercentage = (originalPrice, salePrice) => {
        if (!originalPrice || !salePrice) return 0;
        return Math.round(((originalPrice - salePrice) / originalPrice) * 100);
    };

    const handleProductClick = (productSlug) => {
        navigate(`/product-details/${productSlug}`);
    };


    return (
        <section className="popular section">
            <div className="container">
                <div className="popular_header custom-main-padding">
                    <h2>{title}</h2>
                    {description && <p className="popular_header-text">{description}</p>}
                </div>
                <div className='custom-main-padding'>
                    {products.length > 0 ? (
                        <Slider {...customCarouselSettings}>
                            {products.map((product, index) => {
                                const discountPercentage = calculateDiscountPercentage(
                                    product.original_price,
                                    product.price
                                );

                                return (
                                    <div
                                        key={product.id || index}
                                        className="popular_slider-slide swiper-slide"
                                        onClick={() => handleProductClick(product.slug)}
                                        style={{ cursor: 'pointer' }}
                                    >
                                        <div className="wrapper d-flex flex-column">
                                            <div className="media">
                                                {discountPercentage > 0 && (
                                                    <span className="sale d-flex align-items-center justify-content-center">
                                                        -{discountPercentage}%
                                                    </span>
                                                )}

                                                <picture>
                                                    <img
                                                        src={product.default_image || "https://via.placeholder.com/300"}
                                                        alt={product.name}
                                                        className="img-fluid"
                                                        loading="lazy"
                                                    />
                                                </picture>
                                            </div>
                                            <div className="main d-flex flex-column">
                                                <div className="main_rating">
                                                    <ul className="main_rating-stars d-flex align-items-center accent">
                                                        {renderStars(parseFloat(product.avg_rating || 0))}
                                                    </ul>
                                                </div>
                                                <div className="main_title">
                                                    {(product.name || "").toUpperCase()}
                                                </div>

                                                <div className="main_price">
                                                    {product.original_price ? (
                                                        <span className="price">
                                                            <del className="price price--old" aria-hidden="true">
                                                                ₹{product.original_price}
                                                            </del>
                                                            <span className="sr-only">Discounted price: </span>
                                                            ₹{product.price}
                                                        </span>
                                                    ) : (
                                                        <span className="price">₹{product.price}</span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </Slider>
                    ) : (
                        <div className="text-center py-5">
                            <p>No newly launched products available at the moment.</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default NewlyLaunchProduct;