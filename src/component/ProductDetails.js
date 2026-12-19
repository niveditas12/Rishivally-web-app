import React, { useState, useEffect, useContext } from "react";
import { getProductBySlug } from "../API/Api";
import { useParams } from "react-router-dom";
import { CartContext } from "./CartContext ";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { WishlistContext } from "./WishlistContext ";
import { FaHeart } from "react-icons/fa6";
import { Link } from "react-router-dom";
import defaultAvatar from '../../src/img/defaultavatar.webp';
import fallbackImage from '../../src/img/fallbackimg.png';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const ProductDetails = () => {
    const { slug } = useParams();
    const { addToCart } = useContext(CartContext);
    const { addToWishlist, removeFromWishlist, isInWishlist } = useContext(WishlistContext);
    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState("description");
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isWishlisted, setIsWishlisted] = useState(false);
    const [popupMessage, setPopupMessage] = useState("");

    const [reviewForm, setReviewForm] = useState({
        name: "",
        email: "",
        message: "",
        rating: 0
    });

     const images = product?.images?.filter(
    (image) => image.type === "feature" || image.type === "gallery"
  ) || [];
    const sliderSettings = {
        dots: true,
        infinite:  images.length > 1,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
        arrows: true,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                },
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    arrows: false,
                },
            },
        ],
    };

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await getProductBySlug(slug);
                setProduct(response.data);
                setError(null);
            } catch (err) {
                setError("Failed to load product details.");
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [slug]);

     const handleQuantityChange = (type) => {
        if (type === "increment") {
            if (quantity >= 25) {
                setPopupMessage("For bulk orders, reach out to our business team at +91 99535 18616");
                setTimeout(() => setPopupMessage(''), 5000);
                return;
            }
            setQuantity(prev => prev + 1);
        } else {
            if (quantity > 1) {
                setQuantity(prev => prev - 1);
            }
        }
    };


    const handleTabChange = (tab) => {
        setActiveTab(tab);
    };

    const handleReviewSubmit = (e) => {
        e.preventDefault();
        setReviewForm({
            name: "",
            email: "",
            message: "",
            rating: 0
        });
        alert("Thank you for your review!");
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setReviewForm(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const setRating = (rating) => {
        setReviewForm(prev => ({
            ...prev,
            rating
        }));
    };
  const handleAddToCart = () => {
        if (!product) {
            toast.error("No product to add to cart", {
                position: "top-right",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
            });
            return;
        }

        if (quantity > 25) {
            setPopupMessage("For bulk orders, reach out to our business team at +91 99535 18616");
            setTimeout(() => setPopupMessage(''), 5000);
            return;
        }

        try {
            const cartItem = {
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.default_image,
                slug: product.slug,
                quantity: quantity
            };

            addToCart(cartItem, null, quantity);
            toast.success(`${quantity} ${product.name} added to cart!`, {
                position: "top-right",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
            });
            setQuantity(1);
        } catch (error) {
            console.error("Failed to add item to cart:", error);
            toast.error("Failed to add item to cart. Please try again.", {
                position: "top-right",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
            });
        }
    };

    useEffect(() => {
        if (product?.id != null) {
            setIsWishlisted(() => isInWishlist(product.id));
        }
    }, [product?.id, isInWishlist]);

    const handleWishlistToggle = () => {
        if (!product) return;

        if (isWishlisted) {
            removeFromWishlist(product.id);
            toast.success("Removed from wishlist", { autoClose: 2000 });
        } else {
            const productData = {
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.default_image,
                slug: product.slug
            };
            addToWishlist(productData);
            toast.success("Added to wishlist", { autoClose: 2000 });
        }

        setIsWishlisted(!isWishlisted);
    };

    if (loading) return <div className="loading">Loading product...</div>;
    if (error) return <div className="error">{error}</div>;
    if (!product) return <div className="error">Product not found</div>;

    return (
        <>
                    {popupMessage && <div className="custom-popup">{popupMessage}</div>}

            <ToastContainer />
            <header className="page">
                <div
                    className="page_main container-fluid"
                    style={{
                        backgroundImage: `url(${product.banner_image || fallbackImage})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        backgroundRepeat: 'no-repeat'
                    }}
                >
                    <div className="container">
                        <h1 className="page_header">{product.name}</h1>
                    </div>
                </div>
                <div className="container contact-hamburg">
                    <ul className="page_breadcrumbs d-flex flex-wrap">
                        <li className="page_breadcrumbs-item">
                            <Link className="link" to="/">Home</Link>
                        </li>
                        <li className="page_breadcrumbs-item current">
                            <span>{product.name}</span>
                        </li>
                    </ul>
                </div>
            </header>

            <section className="about section--nopb">
                <div className="container">
                    <div className="about_main d-lg-flex flex-nowrap">
                        {/* <div className="about_main-slider">
                            <div className="about_main-slider--single" data-modal="false">
                                <Slider {...sliderSettings}>
                                    <div className="swiper-slide">
                                        <a href={product.default_image} data-role="gallery">
                                            <picture>
                                                <img
                                                    className="lazy"
                                                    src={product.default_image}
                                                    alt={product.name}
                                                />
                                            </picture>
                                        </a>
                                    </div>

                                    {product.images && product.images.map((image, index) => {
                                        if (image.type === "feature" || image.type === "gallery") {
                                            return (
                                                <div key={image.id} className="swiper-slide">
                                                    <a href={image.url} data-role="gallery">
                                                        <picture>
                                                            <img
                                                                className="lazy"
                                                                src={image.url}
                                                                alt={`${product.name} - ${index + 1}`}
                                                            />
                                                        </picture>
                                                    </a>
                                                </div>
                                            );
                                        }
                                        return null;
                                    })}
                                </Slider>
                            </div>
                        </div> */}
<div className="about_main-slider">
    <div className="about_main-slider--single" data-modal="false">
        <Slider {...sliderSettings}>
            {product.images && product.images
                .filter(image => image.type === "feature" || image.type === "gallery")
                .map((image) => (
                    <div key={image.id} className="swiper-slide">
                        <a href={image.url} data-role="image.type">
                            <picture>
                                <img
                                    className="lazy"
                                    src={image.url}
                                    alt={product.name}
                                />
                            </picture>
                        </a>
                    </div>
                ))
            }
        </Slider>
    </div>
</div>
                        <div className="about_main-info">
                            <div className="about_main-info_product d-sm-flex align-items-center justify-content-between">
                                <h2 className="title">
                                    {(product.name || "").toUpperCase()} {product.sub_name && <span>({product.sub_name})</span>}
                                </h2>


                                <div className="action d-flex"></div>
                            </div>


                            <div className="about_main-info_rating d-flex align-items-center">
                                <ul className="stars d-flex align-items-center accent">
                                    {[...Array(5)].map((_, i) => (
                                        <li key={i} className="stars_star">
                                            <i className={i < Math.floor(product.reviews?.avg_rating || 0) ? "icon-star_fill" : "icon-star"}></i>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div
                                className="about_main-info_description"
                                dangerouslySetInnerHTML={{ __html: product.short_description }}
                            />

                            <span className="about_main-info_price">₹{(product.price * quantity).toFixed(0)}</span>

                            <div className="about_main-info_buy d-flex align-items-center">
                                <div className="qty d-flex align-items-center justify-content-between">
                                    <button
                                        className="qty_minus control d-flex align-items-center"
                                        onClick={() => handleQuantityChange("decrement")}
                                        disabled={quantity <= 1}
                                    >
                                        <i className="icon-minus"></i>
                                    </button>
                                    <input
                                        className="qty_amount"
                                        type="number"
                                        readOnly
                                        value={quantity}
                                        min="1"
                                        max="99"
                                        style={{
                                            width: '40px',
                                            textAlign: 'center',
                                            background: '#fff',
                                            color: '#000',
                                            fontSize: '16px',
                                            padding: '5px',
                                            WebkitAppearance: 'none',
                                            margin: '0',
                                            MozAppearance: 'textfield'
                                        }}
                                    />
                                    <button
                                        className="qty_plus control d-flex align-items-center"
                                        onClick={() => handleQuantityChange("increment")}
                                    >
                                        <i className="icon-plus"></i>
                                    </button>
                                </div>
                                <button className="btn" onClick={handleAddToCart}>Add to Cart</button>

                                <button
                                    className="wishlist-btn"
                                    onClick={handleWishlistToggle}
                                    aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                                >
                                    <FaHeart
                                        color={isWishlisted ? "red" : "#555"}
                                        size={20}
                                    />
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="about_secondary">
                        <div className="mobile-tabs d-lg-none">
                            <div className="tab-buttons">
                                <button
                                    className={activeTab === "description" ? "active" : ""}
                                    onClick={() => setActiveTab("description")}
                                >
                                    Description
                                </button>
                                <button
                                    className={activeTab === "reviews" ? "active" : ""}
                                    onClick={() => setActiveTab("reviews")}
                                >
                                    Reviews ({(product.reviews?.reviews || []).length})
                                </button>
                                <button
                                    className={activeTab === "additional" ? "active" : ""}
                                    onClick={() => setActiveTab("additional")}
                                >
                                    Additional Info
                                </button>
                                <button
                                    className={activeTab === "ingredients" ? "active" : ""}
                                    onClick={() => setActiveTab("ingredients")}
                                >
                                    Ingredient Glossary
                                </button>
                            </div>
                        </div>
                        <div className="about_secondary-content">
                            <ul className="about_secondary-content_nav nav nav-tabs" role="tablist">
                                <li className="nav-item" role="presentation">
                                    <button
                                        className={`nav-link ${activeTab === 'description' ? 'active' : ''}`}
                                        onClick={() => handleTabChange('description')}
                                    >
                                        Description
                                    </button>
                                </li>
                                <li className="nav-item" role="presentation">
                                    <button
                                        className={`nav-link ${activeTab === 'reviews' ? 'active' : ''}`}
                                        onClick={() => handleTabChange('reviews')}
                                    >
                                        Reviews ({product.reviews?.total_reviews || 0})
                                    </button>
                                </li>
                                <li className="nav-item" role="presentation">
                                    <button
                                        className={`nav-link ${activeTab === 'additional' ? 'active' : ''}`}
                                        onClick={() => handleTabChange('additional')}
                                    >
                                        Additional Information
                                    </button>
                                </li>
                                <li className="nav-item" role="presentation">
                                    <button
                                        className={`nav-link ${activeTab === 'ingredients' ? 'active' : ''}`}
                                        onClick={() => handleTabChange('ingredients')}
                                    >
                                        Ingredient Glossary
                                    </button>
                                </li>
                            </ul>

                            <div className="about_secondary-content_tabs tab-content">
                                {activeTab === 'description' && (
                                    <div className="tab-pane show active gray-text">
                                        <div dangerouslySetInnerHTML={{ __html: product.description }} />
                                    </div>
                                )}
                                {activeTab === 'reviews' && (
                                    <div className="tab-pane show active">
                                        <div className="reviews-section">
                                            <ul className="reviews-section_list gray-text">
                                                {(product.reviews?.reviews || []).length > 0 ? (
                                                    (product.reviews.reviews || []).map(review => (
                                                        <li key={review.id} className="review d-flex gap-3 align-items-start">
                                                            <img
                                                                src={review.avatar || defaultAvatar}
                                                                alt={review.name}
                                                                className="review-avatar"
                                                            />
                                                            <div className="review-content flex-grow-1">
                                                                <div className="review_header d-sm-flex flex-wrap justify-content-between">
                                                                    <div>
                                                                        <span className="name">{review.name}</span>
                                                                        <div className="rating d-flex">
                                                                            {[...Array(5)].map((_, i) => (
                                                                                <i
                                                                                    key={i}
                                                                                    className={i < review.rating ? "icon-star_fill star" : "icon-star star"}
                                                                                ></i>
                                                                            ))}
                                                                        </div>
                                                                    </div>
                                                                    <span className="timestamp">
                                                                        {new Date(review.createdAt).toLocaleDateString()}
                                                                    </span>
                                                                </div>
                                                                <p className="review_main">{review.comment}</p>
                                                            </div>
                                                        </li>
                                                    ))
                                                ) : (
                                                    <li className="review">
                                                        <p>No reviews yet. Be the first to review this product!</p>
                                                    </li>
                                                )}
                                            </ul>
                                        </div>
                                    </div>
                                )}
                                {activeTab === 'additional' && (
                                    <div className="tab-pane show active gray-text">
                                        {product.additional_info?.length > 0 ? (
                                            <table className="table d-flex flex-column">
                                                <tbody>
                                                    {product.additional_info.map((info, idx) => (
                                                        <tr key={idx} className="table_row d-flex flex-column flex-lg-row">
                                                            <th className="table_row-header">{info.label}</th>
                                                            <td className="table_row-cell">{info.value}</td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        ) : (
                                            <div dangerouslySetInnerHTML={{ __html: product.additional_description }} />
                                        )}
                                    </div>
                                )}
                                {activeTab === 'ingredients' && (
                                    <div className="tab-pane show active gray-text">
                                        {product.ingredient_glossary ? (
                                            <div dangerouslySetInnerHTML={{ __html: product.ingredient_glossary }} />
                                        ) : product.ingredients ? (
                                            <div>
                                                <h3>Ingredients</h3>
                                                <p>{product.ingredients}</p>
                                            </div>
                                        ) : (
                                            <p>No ingredient information available.</p>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default ProductDetails;