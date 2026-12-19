import { useState } from "react";

import rishiPulmo from "../../src/img/POPULAR PRODUCTS/RishiPulmo.jpg";
import kardioRish from "../../src/img/POPULAR PRODUCTS/Kardiorish.jpg";

const images = [
    require("../../src/img/POPULAR PRODUCTS/RishiPulmo.jpg"),
    require("../../src/img/POPULAR PRODUCTS/RishiPulmo.jpg"),
    require("../../src/img/POPULAR PRODUCTS/RishiPulmo.jpg"),
    require("../../src/img/POPULAR PRODUCTS/RishiPulmo.jpg"),
    require("../../src/img/POPULAR PRODUCTS/RishiPulmo.jpg"),
    require("../../src/img/POPULAR PRODUCTS/RishiPulmo.jpg"),
];
function toggleDropdown(id) {
    var content = document.getElementById(id);
    if (content.style.display === "none") {
        content.style.display = "block";
    } else {
        content.style.display = "none";
    }
}

const products = [
    {
        id: 1,
        title: "Witchcraft Cannabis",
        price: "$7.97",
        image: kardioRish,
        rating: 4,
    },
    {
        id: 2,
        title: "Ice Wreck",
        price: "$7.97",
        image: rishiPulmo,
        rating: 5,
    },
    {
        id: 3,
        title: "House Terp Sauce – 1 Gram",
        price: "$6.97",
        image: rishiPulmo,
        rating: 5,
    },
    {
        id: 4,
        title: "Chem Dawg",
        price: "$6.97",
        image: rishiPulmo,
        rating: 4,
    },
];

const carouselSettings = {
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    dots: true,
    arrows: true,
    responsive: [
        {
            breakpoint: 1024,
            settings: {
                slidesToShow: 3,
                slidesToScroll: 1,
            },
        },
        {
            breakpoint: 768,
            settings: {
                slidesToShow: 2,
                slidesToScroll: 1,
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

const ProductDescription = () => {
    const [mainImage, setMainImage] = useState(images[0]);

    return (
        <div>
            <header className="page">
                <div className="page_main container-fluid">
                    <div className="container">
                        <h1 className="page_header">Product Descriptions            </h1>
                    </div>
                </div>
                <div className="container contact-hamburg ">
                    <ul className="page_breadcrumbs d-flex flex-wrap">
                        <li className="page_breadcrumbs-item">
                            <a className="link" href="index.html">Home</a>
                        </li>
                        <li className="page_breadcrumbs-item current">
                            <span>Single Product</span>
                        </li>
                    </ul>
                </div>
            </header>
            <section className="about section--nopb">
                <div className="container ">
                    <div className="about_main d-md-flex flex-nowrap justify-content-between align-items-start">
                        <div className="about_main-slider about_main-slider-product--destroy">
                            <div className="image-gallery-product">
                                <div className="small-images-product">
                                    {images.slice(0, 2).map((img, index) => (
                                        <img
                                            key={index}
                                            src={img}
                                            alt="Thumbnail"
                                            className="swiper-slide-product small-slider"
                                            onClick={() => setMainImage(img)}
                                        />
                                    ))}
                                    <div className="show-more-product">+</div>
                                </div>

                                <div className="large-image-product">
                                    <img src={mainImage} alt="Main Product" />
                                </div>
                            </div>
                        </div>
                        <div className="about_wrapper" data-sticky="true">
                            <div className="about_main-info">
                                <div
                                    className="about_main-info_product d-sm-flex flex-md-column flex-xl-row align-items-center align-items-md-start align-items-xl-center justify-content-between"
                                >
                                    <h2 className="title">Purple Suver Haze</h2>
                                    <div className="action d-flex">
                                        <a
                                            className="action_link d-flex align-items-center justify-content-center"
                                            href="#"
                                            data-role="wishlist"
                                        >
                                            <i className="icon-heart"></i>
                                        </a>
                                        <a
                                            className="action_link d-flex align-items-center justify-content-center"
                                            href="#"
                                            data-trigger="compare"
                                        >
                                            <i className="icon-compare"></i>
                                        </a>
                                    </div>
                                </div>
                                <div className="about_main-info_rating d-flex align-items-center">
                                    <ul className="stars d-flex align-items-center accent">
                                        <li className="stars_star">
                                            <i className="icon-star_fill"></i>
                                        </li>
                                        <li className="stars_star">
                                            <i className="icon-star_fill"></i>
                                        </li>
                                        <li className="stars_star">
                                            <i className="icon-star_fill"></i>
                                        </li>
                                        <li className="stars_star">
                                            <i className="icon-star_fill"></i>
                                        </li>
                                        <li className="stars_star">
                                            <i className="icon-star_fill"></i>
                                        </li>
                                    </ul>
                                    <a className="reviews-amount" href="#reviews">(2 customer reviews)</a>
                                </div>
                                <h>Description</h>
                                <p className="about_main-info_description">
                                    A respiratory supplement improving lung function, reducing mucus
                                    buildup, and supporting overall breathing efficiency.

                                    Contains herbal expectorants that clear airways, soothing throat irritation,
                                    and enhance oxygen intake naturally

                                    Helps fight seasonal allergies, pollution effects, and respiratory infections
                                    while strengthening immunity.

                                    Supports long-term lung detoxification, reducing inflammation, and
                                    promoting overall respiratory wellness safely.

                                    Ideal for individuals experiencing breathing difficulties, frequent cough, or
                                    lung-related concerns effectively.
                                </p>
                                <div
                                    className="about_main-info_block d-flex flex-column flex-sm-row flex-md-column flex-xl-row align-items-sm-center align-items-md-start align-items-xl-center"
                                >
                                    <h5 className="title">Weight</h5>
                                    <ul className="weight-list list d-flex flex-wrap">
                                        <li className="list-item">
                                            <input type="radio" id="weight1" name="weight" />
                                            <label htmlFor="weight1">1g</label>
                                        </li>
                                        <li className="list-item">
                                            <input type="radio" id="weight2" name="weight" />
                                            <label htmlFor="weight2">3.5g</label>
                                        </li>
                                        <li className="list-item">
                                            <input type="radio" id="weight4" name="weight" />
                                            <label htmlFor="weight4">7g</label>
                                        </li>
                                        <li className="list-item">
                                            <input type="radio" id="weight6" name="weight" />
                                            <label htmlFor="weight6">14g</label>
                                        </li>
                                    </ul>
                                </div>
                                {/* <div
                                    className="about_main-info_block d-flex flex-column flex-sm-row flex-md-column flex-xl-row align-items-sm-center align-items-md-start align-items-xl-center"
                                >
                                    <h5 className="title">Quantity</h5>
                                    <div className="qty d-flex align-items-center justify-content-between">
                                        <span className="qty_minus control disabled d-flex align-items-center">
                                            <i className="icon-minus"></i>
                                        </span>
                                        <input className="qty_amount" type="number" readOnly value="1" min="1" max="99" />
                                        <span className="qty_plus control d-flex align-items-center">
                                            <i className="icon-plus"></i>
                                        </span>
                                    </div>
                                </div>
                                <div className="d-flex align-items-center">
                                    <span className="about_main-info_price">$34.78</span>
                                    <a className="btn" href="#">Add to Cart</a>
                                </div>
                                <div className="about_main-info_list d-sm-flex flex-md-column flex-xl-row justify-content-between">
                                    <div className="column">
                                        <div className="list-item">
                                            <span className="property">Category:</span>
                                            <span className="value">Flower</span>
                                        </div>
                                        <div className="list-item">
                                            <span className="property">Plant Type:</span>
                                            <span className="value">Hybrid</span>
                                        </div>
                                        <div className="list-item">
                                            <span className="property">THC:</span>
                                            <span className="value">10.3mg/g</span>
                                        </div>
                                        <div className="list-item">
                                            <span className="property">CBD:</span>
                                            <span className="value">0.33%</span>
                                        </div>
                                    </div>
                                    <div className="column">
                                        <div className="list-item">
                                            <span className="property">Effects:</span>
                                            <span className="value">Calm, Happy, Relaxed</span>
                                        </div>
                                        <div className="list-item">
                                            <span className="property">Tags:</span>
                                            <span className="value">Cannabis, flower</span>
                                        </div>
                                        <div className="list-item">
                                            <span className="property">SKU:</span>
                                            <span className="value">1234567</span>
                                        </div>
                                    </div>

                                </div> */}
                            </div>
                            {/* <div className="dropdown-section">
                                <button className="dropdown-toggle" onClick={() => toggleDropdown('additional-info')}>
                                    <h className="property "> Additional Information </h>
                                </button>
                                <div id="additional-info" className="dropdown-content" style={{ display: 'none' }}>
                                    <p>More details about the product...</p>
                                </div>
                            </div> */}
{/* 
                            <div className="dropdown-section">
                                <button className="dropdown-toggle" onClick={() => toggleDropdown('reviews')}>
                                    Reviews (2)
                                </button>
                                <div id="reviews" className="dropdown-content" style={{ display: 'none' }}>
                                    <p>Customer reviews will be displayed here...</p>
                                </div>
                            </div> */}
                        </div>

                    </div>

                </div>
            </section>
            <div>

                {/* <aside className="related section">
                    <div className="container">
                        <div className="related_header">
                            <h2 className="related_header-title">Related Products</h2>
                            <p className="related_header-text">
                                Suscipit tellus mauris a diam maecenas sed enim ut sem. Turpis
                                egestas maecenas pharetra convallis posuere
                            </p>
                        </div>
                        <Slider {...carouselSettings}>
                            {products.map((product) => (
                                <div key={product.id} className=" popular_slider-slide swiper-slide">
                                    <div className="wrapper d-flex flex-column">
                                        <div className="media">
                                            <div className="overlay d-flex flex-column align-items-center justify-content-center">
                                                <ul className="action d-flex align-items-center justify-content-center">
                                                    <li className="list-item">
                                                        <a
                                                            className="action_link d-flex align-items-center justify-content-center"
                                                            href="#"
                                                            data-trigger="compare"
                                                        >
                                                            <i className="icon-compare"></i>
                                                        </a>
                                                    </li>
                                                    <li className="list-item">
                                                        <a
                                                            className="action_link d-flex align-items-center justify-content-center"
                                                            href="#"
                                                        >
                                                            <i className="icon-basket"></i>
                                                        </a>
                                                    </li>
                                                    <li className="list-item">
                                                        <a
                                                            className="action_link d-flex align-items-center justify-content-center"
                                                            href="#"
                                                            data-role="wishlist"
                                                        >
                                                            <i className="icon-heart"></i>
                                                        </a>
                                                    </li>
                                                    <li className="list-item">
                                                        <a
                                                            className="action_link d-flex align-items-center justify-content-center"
                                                            href="#"
                                                            data-trigger="view"
                                                        >
                                                            <i className="icon-eye"></i>
                                                        </a>
                                                    </li>
                                                </ul>
                                            </div>

                                            <picture>
                                                <img
                                                    src={product.image}
                                                    alt="Hero Image"
                                                    className="img-fluid"
                                                    loading="lazy"
                                                />
                                            </picture>
                                        </div>
                                        <div className="main d-flex flex-column">
                                            <div className="main_rating">
                                                <ul className="main_rating-stars d-flex align-items-center accent">
                                                    {Array.from({ length: product.rating }).map((_, index) => (
                                                        <li key={index} className="main_rating-stars_star">
                                                            <i className="icon-star_fill"></i>
                                                        </li>
                                                    ))}
                                                    {Array.from({ length: 5 - product.rating }).map((_, index) => (
                                                        <li key={index + product.rating} className="main_rating-stars_star">
                                                            <i className="icon-star"></i>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                            <a
                                                className="main_title"
                                                href="product.html"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                {product.title}
                                            </a>
                                            <div className="main_price">
                                                <span className="price">{product.price}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </Slider>
                    </div>
                </aside> */}
             
            </div>
        </div>
    );
};

export default ProductDescription;
