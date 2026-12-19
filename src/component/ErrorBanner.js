import React from 'react';

const ErrorBanner = () => {
    return (
        <div>
            <header className="page">
                <div className="page_main container-fluid">
                    <div className="container">
                        <h1 className="page_header">Error Page</h1>
                    </div>
                </div>
                <div className="container">
                    <ul className="page_breadcrumbs d-flex flex-wrap">
                        <li className="page_breadcrumbs-item">
                            <a className="link" href="index..html">Home</a>
                        </li>
                        <li className="page_breadcrumbs-item current">
                            <span>Error Page</span>
                        </li>
                    </ul>
                </div>
            </header>
            <main className="error section--nopb">
                <div className="container">
                    <div className="error_media">
                        <picture>
                            <source data-srcset="img/shop/leaf.webp" srcSet="img/shop/leaf.webp" type="image/webp" />
                            <img className="lazy error_media-img" data-src="img/placeholder.jpg" src="img/placeholder.jpg" alt="404" />
                        </picture>
                    </div>
                    <div className="error_main d-flex flex-column align-items-center">
                        <h3 className="error_main-title">Page not Found</h3>
                        <p className="error_main-text d-md-flex flex-column align-items-center">
                            <span className="linebreak">The page you are looking for doesn't exist.</span>
                            <span className="linebreak">Looks like you are in the wrong place.</span>
                            <span className="linebreak">Let us guide you back!</span>
                        </p>
                        <a className="btn" href="index-2.html">Back to Home Page</a>
                    </div>
                </div>
            </main>
            <aside className="recommended section">
                <div className="container">
                    <h2 className="recommended_title">Recommended Items on Sale</h2>
                    <ul className="products_list d-sm-flex flex-wrap">
                        <li className="products_list-item col-sm-6 col-lg-4 col-xl-3" data-order="1">
                            <div className="products_list-item_wrapper d-flex flex-column">
                                <div className="media">
                                    <a href="product.html" target="_blank" rel="noopener noreferrer">
                                        <picture>
                                            <source data-srcset="img/shop/leaf.webp" srcSet="img/shop/leaf.webp" type="image/webp" />
                                            <img
                                                className="lazy preview"
                                                data-src="img/placeholder.jpg"
                                                src="img/placeholder.jpg"
                                                alt="High CBD 50 Oil"
                                            />
                                        </picture>
                                    </a>
                                    <div className="overlay d-flex justify-content-between align-items-start">
                                        <div className="action d-flex flex-column">
                                            <a
                                                className="action_link d-flex align-items-center justify-content-center"
                                                href="#"
                                                data-trigger="compare"
                                            >
                                                <i className="icon-compare"></i>
                                            </a>
                                            <a
                                                className="action_link d-flex align-items-center justify-content-center"
                                                href="#"
                                                data-role="wishlist"
                                            >
                                                <i className="icon-heart"></i>
                                            </a>
                                        </div>
                                    </div>
                                    <span className="label">Sale</span>
                                </div>
                                <div className="main d-flex flex-column align-items-center justify-content-between">
                                    <div className="main_rating">
                                        <ul className="main_rating-stars d-flex align-items-center justify-content-center accent">
                                            <li className="main_rating-stars_star">
                                                <i className="icon-star_fill"></i>
                                            </li>
                                            <li className="main_rating-stars_star">
                                                <i className="icon-star_fill"></i>
                                            </li>
                                            <li className="main_rating-stars_star">
                                                <i className="icon-star_fill"></i>
                                            </li>
                                            <li className="main_rating-stars_star">
                                                <i className="icon-star_fill"></i>
                                            </li>
                                            <li className="main_rating-stars_star">
                                                <i className="icon-star_fill"></i>
                                            </li>
                                        </ul>
                                    </div>
                                    <a className="main_title" href="product.html" target="_blank" rel="noopener noreferrer">High CBD 50 Oil</a>
                                    <ul className="main_table d-flex flex-column align-items-center">
                                        <li className="list-item">
                                            <span className="property">THC</span>
                                            <span className="value">117.00-23.00%</span>
                                        </li>
                                        <li className="list-item">
                                            <span className="property">CBD</span>
                                            <span className="value">0.00-1.00%</span>
                                        </li>
                                    </ul>
                                    <div className="main_price">
                                        <span className="price price--old">$7.97</span>
                                        <span className="price price--new">$5.99</span>
                                    </div>
                                    <a className="btn btn--green" href="#">Add to Cart</a>
                                </div>
                            </div>
                        </li>
                        <li className="products_list-item col-sm-6 col-lg-4 col-xl-3" data-order="2">
                            <div className="products_list-item_wrapper d-flex flex-column">
                                <div className="media">
                                    <a href="product.html" target="_blank" rel="noopener noreferrer">
                                        <picture>
                                            <source data-srcset="img/shop/leaf.webp" srcSet="img/shop/leaf.webp" type="image/webp" />
                                            <img
                                                className="lazy preview"
                                                data-src="img/placeholder.jpg"
                                                src="img/placeholder.jpg"
                                                alt="CBD Plus Formula Oil"
                                            />
                                        </picture>
                                    </a>
                                    <div className="overlay d-flex justify-content-between align-items-start">
                                        <div className="action d-flex flex-column">
                                            <a
                                                className="action_link d-flex align-items-center justify-content-center"
                                                href="#"
                                                data-trigger="compare"
                                            >
                                                <i className="icon-compare"></i>
                                            </a>
                                            <a
                                                className="action_link d-flex align-items-center justify-content-center"
                                                href="#"
                                                data-role="wishlist"
                                            >
                                                <i className="icon-heart"></i>
                                            </a>
                                        </div>
                                    </div>
                                    <span className="label">Sale</span>
                                </div>
                                <div className="main d-flex flex-column align-items-center justify-content-between">
                                    <div className="main_rating">
                                        <ul className="main_rating-stars d-flex align-items-center justify-content-center accent">
                                            <li className="main_rating-stars_star">
                                                <i className="icon-star_fill"></i>
                                            </li>
                                            <li className="main_rating-stars_star">
                                                <i className="icon-star_fill"></i>
                                            </li>
                                            <li className="main_rating-stars_star">
                                                <i className="icon-star_fill"></i>
                                            </li>
                                            <li className="main_rating-stars_star">
                                                <i className="icon-star_fill"></i>
                                            </li>
                                            <li className="main_rating-stars_star">
                                                <i className="icon-star_fill"></i>
                                            </li>
                                        </ul>
                                    </div>
                                    <a className="main_title" href="product.html" target="_blank" rel="noopener noreferrer">CBD Plus Formula Oil</a>
                                    <ul className="main_table d-flex flex-column align-items-center">
                                        <li className="list-item">
                                            <span className="property">THC</span>
                                            <span className="value">117.00-23.00%</span>
                                        </li>
                                        <li className="list-item">
                                            <span className="property">CBD</span>
                                            <span className="value">0.00-1.00%</span>
                                        </li>
                                    </ul>
                                    <div className="main_price">
                                        <span className="price price--old">$9.97</span>
                                        <span className="price price--new">$7.99</span>
                                    </div>
                                    <a className="btn btn--green" href="#">Add to Cart</a>
                                </div>
                            </div>
                        </li>
                        <li className="products_list-item col-sm-6 col-lg-4 col-xl-3" data-order="3">
                            <div className="products_list-item_wrapper d-flex flex-column">
                                <div className="media">
                                    <a href="product.html" target="_blank" rel="noopener noreferrer">
                                        <picture>
                                            <source data-srcset="img/shop/leaf.webp" srcSet="img/shop/leaf.webp" type="image/webp" />
                                            <img
                                                className="lazy preview"
                                                data-src="img/placeholder.jpg"
                                                src="img/placeholder.jpg"
                                                alt="Dark Dream"
                                            />
                                        </picture>
                                    </a>
                                    <div className="overlay d-flex justify-content-between align-items-start">
                                        <div className="action d-flex flex-column">
                                            <a
                                                className="action_link d-flex align-items-center justify-content-center"
                                                href="#"
                                                data-trigger="compare"
                                            >
                                                <i className="icon-compare"></i>
                                            </a>
                                            <a
                                                className="action_link d-flex align-items-center justify-content-center"
                                                href="#"
                                                data-role="wishlist"
                                            >
                                                <i className="icon-heart"></i>
                                            </a>
                                        </div>
                                    </div>
                                    <span className="label">Sale</span>
                                </div>
                                <div className="main d-flex flex-column align-items-center justify-content-between">
                                    <div className="main_rating">
                                        <ul className="main_rating-stars d-flex align-items-center justify-content-center accent">
                                            <li className="main_rating-stars_star">
                                                <i className="icon-star_fill"></i>
                                            </li>
                                            <li className="main_rating-stars_star">
                                                <i className="icon-star_fill"></i>
                                            </li>
                                            <li className="main_rating-stars_star">
                                                <i className="icon-star_fill"></i>
                                            </li>
                                            <li className="main_rating-stars_star">
                                                <i className="icon-star_fill"></i>
                                            </li>
                                            <li className="main_rating-stars_star">
                                                <i className="icon-star_fill"></i>
                                            </li>
                                        </ul>
                                    </div>
                                    <a className="main_title" href="product.html" target="_blank" rel="noopener noreferrer">Dark Dream</a>
                                    <ul className="main_table d-flex flex-column align-items-center">
                                        <li className="list-item">
                                            <span className="property">THC</span>
                                            <span className="value">117.00-23.00%</span>
                                        </li>
                                        <li className="list-item">
                                            <span className="property">CBD</span>
                                            <span className="value">0.00-1.00%</span>
                                        </li>
                                    </ul>
                                    <div className="main_price">
                                        <span className="price price--old">$6.66</span>
                                        <span className="price price--new">$4.99</span>
                                    </div>
                                    <a className="btn btn--green" href="#">Add to Cart</a>
                                </div>
                            </div>
                        </li>
                        <li className="products_list-item col-sm-6 col-lg-4 col-xl-3" data-order="4">
                            <div className="products_list-item_wrapper d-flex flex-column">
                                <div className="media">
                                    <a href="product.html" target="_blank" rel="noopener noreferrer">
                                        <picture>
                                            <source data-srcset="img/shop/leaf.webp" srcSet="img/shop/leaf.webp" type="image/webp" />
                                            <img
                                                className="lazy preview"
                                                data-src="img/placeholder.jpg"
                                                src="img/placeholder.jpg"
                                                alt="Bruce Banner"
                                            />
                                        </picture>
                                    </a>
                                    <div className="overlay d-flex justify-content-between align-items-start">
                                        <div className="action d-flex flex-column">
                                            <a
                                                className="action_link d-flex align-items-center justify-content-center"
                                                href="#"
                                                data-trigger="compare"
                                            >
                                                <i className="icon-compare"></i>
                                            </a>
                                            <a
                                                className="action_link d-flex align-items-center justify-content-center"
                                                href="#"
                                                data-role="wishlist"
                                            >
                                                <i className="icon-heart"></i>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                                <div className="main d-flex flex-column align-items-center justify-content-between">
                                    <div className="main_rating">
                                        <ul className="main_rating-stars d-flex align-items-center justify-content-center accent">
                                            <li className="main_rating-stars_star">
                                                <i className="icon-star_fill"></i>
                                            </li>
                                            <li className="main_rating-stars_star">
                                                <i className="icon-star_fill"></i>
                                            </li>
                                            <li className="main_rating-stars_star">
                                                <i className="icon-star_fill"></i>
                                            </li>
                                            <li className="main_rating-stars_star">
                                                <i className="icon-star_fill"></i>
                                            </li>
                                            <li className="main_rating-stars_star">
                                                <i className="icon-star_fill"></i>
                                            </li>
                                        </ul>
                                    </div>
                                    <a className="main_title" href="product.html" target="_blank" rel="noopener noreferrer">Bruce Banner</a>
                                    <ul className="main_table d-flex flex-column align-items-center">
                                        <li className="list-item">
                                            <span className="property">THC</span>
                                            <span className="value">117.00-23.00%</span>
                                        </li>
                                        <li className="list-item">
                                            <span className="property">CBD</span>
                                            <span className="value">0.00-1.00%</span>
                                        </li>
                                    </ul>
                                    <div className="main_price">
                                        <span className="price">$2.99</span>
                                    </div>
                                    <a className="btn btn--green" href="#">Add to Cart</a>
                                </div>
                            </div>
                        </li>
                    </ul>
                </div>
                <span className="recommended_deco">
                    <span className="recommended_deco-circle recommended_deco-circle--secondary"></span>
                    <span className="recommended_deco-circle recommended_deco-circle--accent"></span>
                </span>
            </aside>
        </div>
    );
};

export default ErrorBanner;
