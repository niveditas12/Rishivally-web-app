import React, { useEffect, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import Slider from "react-slick";
import { getPaginatedProductList } from "../API/Api";
import { useNavigate } from "react-router-dom";
import { capitalizeWords } from "../utils/capitalize";

const BestSellingProduct = ({ name, description }) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchBestSellingProducts = async () => {
            try {
                setLoading(true);
                const response = await getPaginatedProductList({
                    collection_id: 'best-selling-products',
                    limit: 10
                });
                setProducts(response.data || []);
            } catch (err) {
                console.error("Failed to fetch best-selling products:", err);
                setError("Failed to load products. Please try again later.");
            } finally {
                setLoading(false);
            }
        };

        fetchBestSellingProducts();
    }, []);

    const advancedCarouselSettings = {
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
                    transform: 'translateY(-50%)',
                    left: '-25px',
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
                    transform: 'translateY(-50%)',
                    right: '-25px',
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

    const handleProductClick = (productSlug) => {
        navigate(`/product-details/${productSlug}`);
    };

    return (
        <section className="popular section">
            <div className="container">
                <div className="popular_header custom-main-padding">
                    <h2 className="popular_header-title">
                        {capitalizeWords(name || "Best Selling Products")}
                    </h2>
                    <p className="popular_header-text">
                        {description || ""}
                    </p>
                </div>

                <div className='custom-main-padding'>
                    {products && products.length > 0 ? (
                        <Slider {...advancedCarouselSettings}>
                            {products.map((product) => (
                                <div
                                    className="popular_slider-slide swiper-slide"
                                    key={product.id}
                                    onClick={() => handleProductClick(product.slug)}
                                    style={{ cursor: 'pointer' }}
                                >
                                    <div className="wrapper d-flex flex-column">
                                        <div className="media">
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
                                                    {[...Array(5)].map((_, i) => (
                                                        <li className="main_rating-stars_star" key={i}>
                                                            <i className={i < Math.round(parseFloat(product.avg_rating || 0)) ? "icon-star_fill" : "icon-star"}></i>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                            <div className="main_title">
                                                {product.name?.toUpperCase()}
                                            </div>

                                            <div className="main_price">
                                                {product.sale_price ? (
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
                        <p className="text-center">No best selling products available at the moment.</p>
                    )}
                </div>
            </div>
        </section>
    );
};

export default BestSellingProduct;