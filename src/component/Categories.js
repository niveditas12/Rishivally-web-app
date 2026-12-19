import React, { useState, useRef, useEffect } from 'react';
import { getProductList, getComboList, getCategories } from '../API/Api';
import { useNavigate } from 'react-router-dom';
import Slider from "react-slick";
import { IoIosLeaf } from "react-icons/io";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Categories = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('tab1');
    const [products, setProducts] = useState([]);
    const [combos, setCombos] = useState([]);
    const [loading, setLoading] = useState(false);
    const [comboLoading, setComboLoading] = useState(false);
    const [error, setError] = useState(null);
    const [comboError, setComboError] = useState(null);
    const [sortField, setSortField] = useState('name');
    const [sortOrder, setSortOrder] = useState('ASC');
    const [currentSlide, setCurrentSlide] = useState(0);
    const [currentComboSlide, setCurrentComboSlide] = useState(0);
    const sliderRef = useRef(null);
    const comboSliderRef = useRef(null);
    
    // New state for categories
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState(null);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await getCategories();
                if (response.status) {
                    setCategories(response.data);
                }
            } catch (err) {
                console.error("Failed to fetch categories:", err);
            }
        };

        fetchCategories();
    }, []);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                const response = await getProductList(null, { sortField, sortOrder });
                setProducts(response.data);
                setError(null);
            } catch (err) {
                setError('Failed to fetch products');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        const fetchCombos = async () => {
            try {
                setComboLoading(true);
                const response = await getComboList('');
                const sortedCombos = [...response.data].sort((a, b) => {
                    const nameA = a.name?.toUpperCase() || '';
                    const nameB = b.name?.toUpperCase() || '';
                    return nameA.localeCompare(nameB);
                });
                setCombos(sortedCombos);
                setComboError(null);
            } catch (err) {
                setComboError('Failed to fetch disease combos');
                console.error(err);
            } finally {
                setComboLoading(false);
            }
        };

        if (activeTab === 'tab1') {
            fetchProducts();
        } else if (activeTab === 'tab2') {
            fetchCombos();
        }
    }, [sortField, sortOrder, activeTab]);

    const handleSortChange = (field) => {
        if (sortField === field) {
            setSortOrder(sortOrder === 'ASC' ? 'DESC' : 'ASC');
        } else {
            setSortField(field);
            setSortOrder('ASC');
        }
    };

    const handleCategorySelect = (categorySlug) => {
        setSelectedCategory(categorySlug);
        // You can add additional logic here to filter combos by category
    };

    const categoryCarouselSettings = {
        dots: false,
        infinite: false,
        speed: 500,
        slidesToShow: 7,
        arrows: true,
        slidesToScroll: 2,
        responsive: [
            { breakpoint: 1400, settings: { slidesToShow: 6 } },
            { breakpoint: 1200, settings: { slidesToShow: 5 } },
            { breakpoint: 992, settings: { slidesToShow: 4 } },
            { breakpoint: 768, settings: { slidesToShow: 3 } },
            { breakpoint: 480, settings: { slidesToShow: 2, slidesToScroll: 2 } }
        ]
    };

    const productSliderSettings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
        beforeChange: (current, next) => {
            if (activeTab === 'tab1') {
                setCurrentSlide(next);
            } else {
                setCurrentComboSlide(next);
            }
        },
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                },
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                },
            },
        ],
    };

    const handleDotClick = (index, isCombo = false) => {
        if (isCombo) {
            setCurrentComboSlide(index);
            if (comboSliderRef.current) {
                comboSliderRef.current.slickGoTo(index);
            }
        } else {
            setCurrentSlide(index);
            if (sliderRef.current) {
                sliderRef.current.slickGoTo(index);
            }
        }
    };

    return (
        <div className="categories section--nopb">
            <div className="container">
                <div className="popular_header custom-main-padding text-center">
                    <h2 className="popular_header-title h2 header-title">Our Categories</h2>

                    <div className="tabs-container" style={{ marginTop: '20px' }}>
                        <div className="tabs">
                            <button
                                className={`tab-button ${activeTab === 'tab1' ? 'active' : ''}`}
                                onClick={() => {
                                    setActiveTab('tab1');
                                    navigate('/shop');
                                }}
                            >
                                Medicine By Name
                            </button>
                            <button
                                className={`tab-button ${activeTab === 'tab2' ? 'active' : ''}`}
                                onClick={() => {
                                    setActiveTab('tab2');
                                    navigate('/medicine-by-disease');
                                }}
                            >
                                Medicine By Disease
                            </button>
                        </div>

                        <div className="tab-content">
                            {activeTab === 'tab1' && (
                                <div className="tab-pane">
                                    {loading ? (
                                        <p>Loading products...</p>
                                    ) : error ? (
                                        <p className="text-danger">{error}</p>
                                    ) : (
                                        <>
                                            <div className="row">
                                                <Slider ref={sliderRef} {...productSliderSettings}>
                                                    {products.map((product) => (
                                                        <div key={product.id} className="col-md-4 mb-4 d-flex">
                                                            <div className="card h-100">
                                                                <img
                                                                    src={product.default_image}
                                                                    className="card-img-top"
                                                                    alt={product.name}
                                                                    style={{ height: '', objectFit: 'cover' }}
                                                                />
                                                                <div className="card-body">
                                                                    <h5 className="card-title product-name">
                                                                        {product.name?.toUpperCase()}
                                                                    </h5>
                                                                    <div className="card-text" dangerouslySetInnerHTML={{ __html: product.short_description }} />
                                                                    <div className="d-flex justify-content-center align-items-center price">
                                                                        <span className="text-muted prices">₹{product.price}</span>
                                                                        {product.sale_price > 0 && (
                                                                            <span className="text-danger">
                                                                                <del>₹{product.sale_price}</del>
                                                                            </span>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                                <div className="card-footer bg-transparent">
                                                                    <button className="btn btn-primary w-100" onClick={() => navigate(`/product-details/${product.slug}`)}>
                                                                        View Details
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </Slider>

                                                <div className="custom-pagination-dots" style={{
                                                    marginTop: '20px',
                                                    textAlign: 'center',
                                                    width: '100%',
                                                    position: 'relative',
                                                    zIndex: 1
                                                }}>
                                                    {Array.from({ length: products.length }).map((_, index) => (
                                                        <span
                                                            key={index}
                                                            onClick={() => handleDotClick(index)}
                                                            className={`dot ${currentSlide === index ? 'active' : ''}`}
                                                            style={{
                                                                width: '12px',
                                                                height: '12px',
                                                                margin: '0 5px',
                                                                borderRadius: '50%',
                                                                backgroundColor: currentSlide === index ? '#214842' : '#ccc',
                                                                cursor: 'pointer',
                                                                display: 'inline-block',
                                                            }}
                                                        ></span>
                                                    ))}
                                                </div>
                                            </div>
                                        </>
                                    )}
                                </div>
                            )}
                            {activeTab === 'tab2' && (
                                <div className="tab-pane">
                                    {/* Category Carousel for Medicine By Disease */}
                                    <div className="category-carousel-wrapper tab-content container mb-4">
                                        <Slider {...categoryCarouselSettings}>
                                            {categories.map((category) => (
                                                <div key={category.id} className="category-slide">
                                                    <label
                                                        className={`category-item ${selectedCategory === category.slug ? "active" : ""}`}
                                                    >
                                                        <input
                                                            type="radio"
                                                            name="category-carousel"
                                                            checked={selectedCategory === category.slug}
                                                            onChange={() => handleCategorySelect(category.slug)}
                                                        />
                                                        <div className="category-card">
                                                            {category.imageUrl && (
                                                                <img src={category.imageUrl} alt={category.title} />
                                                            )}
                                                            <span className='category-text'>{category.title}</span>
                                                        </div>
                                                    </label>
                                                </div>
                                            ))}
                                        </Slider>
                                    </div>
                                    
                                    {comboLoading ? (
                                        <p>Loading disease combos...</p>
                                    ) : comboError ? (
                                        <p className="text-danger">{comboError}</p>
                                    ) : (
                                        <>
                                            <div className="row">
                                                <Slider ref={comboSliderRef} {...productSliderSettings}>
                                                    {combos.map((combo) => (
                                                        <div key={combo.id} className="col-md-4 mb-4 d-flex">
                                                            <div className="card h-100 combo">
                                                                <img
                                                                    src={combo.default_image}
                                                                    className="card-img-top"
                                                                    alt={combo.name}
                                                                    style={{ height: '', objectFit: 'cover' }}
                                                                />
                                                                <div className="card-body">
                                                                    <h5 className="card-title">{combo.name}</h5>
                                                                    <p className="card-text" dangerouslySetInnerHTML={{ __html: combo.short_description }} />
                                                                    <div className="d-flex justify-content-center align-items-center price">
                                                                        <span className="text-muted"></span>
                                                                        {combo.sale_price > 0 && (
                                                                            <span className="text-danger">
                                                                                <del></del>
                                                                            </span>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                                <div className="card-footer bg-transparent">
                                                                    <button className="btn btn-primary w-100" onClick={() => navigate(`/combo-details/${combo.slug}`)}>
                                                                        View Details
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </Slider>

                                                <div className="custom-pagination-dots" style={{
                                                    marginTop: '20px',
                                                    textAlign: 'center',
                                                    width: '100%',
                                                    position: 'relative',
                                                    zIndex: 1
                                                }}>
                                                    {Array.from({ length: Math.ceil(combos.length / 3) }).map((_, index) => (
                                                        <span
                                                            key={index}
                                                            onClick={() => handleDotClick(index, true)}
                                                            className={`dot ${currentComboSlide === index ? 'active' : ''}`}
                                                            style={{
                                                                width: '12px',
                                                                height: '12px',
                                                                margin: '0 5px',
                                                                borderRadius: '50%',
                                                                backgroundColor: currentComboSlide === index ? '#214842' : '#ccc',
                                                                cursor: 'pointer',
                                                                display: 'inline-block',
                                                            }}
                                                        ></span>
                                                    ))}
                                                </div>
                                            </div>
                                        </>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Categories;