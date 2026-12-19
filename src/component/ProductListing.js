import React, { useEffect, useState, useRef } from 'react';
import { IoIosLeaf } from "react-icons/io";
import { FaYoutube } from "react-icons/fa";
import { useNavigate, useSearchParams, useLocation } from 'react-router-dom';
import { getProductList, getCategories } from '../API/Api';
import { Link } from "react-router-dom";
import { getHomePageData } from '../API/Api';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const ProductListing = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || null);
  const [searchTerm, setSearchTerm] = useState(searchParams.get("search") || "");
  const [pendingSearch, setPendingSearch] = useState(searchParams.get("search") || "");
  const [currentPage, setCurrentPage] = useState(1);
  const [productsPerPage] = useState(8);
  const [totalProducts, setTotalProducts] = useState(0);
  const [contactData, setContactData] = useState(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const topRef = useRef(null);
  const productsSectionRef = useRef(null);
  const location = useLocation();

  // Track last clicked category
  const lastClickedCategoryRef = useRef(null);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const fetchContactPageData = async () => {
      try {
        const data = await getHomePageData('shop_page');
        setContactData(data.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching contact page data:", error);
        setLoading(false);
      }
    };

    fetchContactPageData();
  }, []);

  // Scroll with constant speed (px/ms)
  const smoothScrollTo = (targetY, speed = 1) => {
    const startY = window.pageYOffset;
    const distance = targetY - startY;
    const duration = Math.abs(distance) / speed; // auto adjust based on distance
    let startTime = null;

    const animate = (time) => {
      if (!startTime) startTime = time;
      const elapsed = time - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Linear movement (constant speed)
      window.scrollTo(0, startY + distance * progress);

      if (elapsed < duration) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  };

  const jsonData = contactData?.json;

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const search = searchParams.get("search");
        const category = searchParams.get("category");

        const filters = {
          page: currentPage,
          per_page: productsPerPage
        };

        if (search) filters.search = search;
        if (category) filters.category = category;

        const response = await getProductList(category, filters);

        if (response.status && response.data) {
          setProducts(response.data.products || response.data);
          setTotalProducts(response.data.total || response.data.length);
        } else {
          setProducts([]);
          setTotalProducts(0);
        }
      } catch (err) {
        console.error("Failed to fetch products:", err);
        setError("Failed to load products. Please try again later.");
      } finally {
        setLoading(false);

        // Always scroll after products load if it was a category click
        if (lastClickedCategoryRef.current) {
          setTimeout(() => {
            scrollToProductsSection();
            lastClickedCategoryRef.current = null;
          }, 300);
        }
      }
    };

    fetchProducts();
  }, [searchParams, currentPage, productsPerPage]);

  useEffect(() => {
    if (!loading && topRef.current) {
      setTimeout(() => {
        topRef.current.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }, [products, loading]);

  useEffect(() => {
    const search = searchParams.get("search");
    const category = searchParams.get("category");

    if (search) setSearchTerm(search);
    if (category) setSelectedCategory(category);
  }, [searchParams]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await getCategories();
        if (response.status) {
          setCategories(response.data);
        } else {
          setError("No categories found.");
        }
      } catch (err) {
        console.error("Failed to fetch categories:", err);
        setError("Failed to load categories. Please try again later.");
      }
    };

    fetchCategories();
  }, []);

  const handleProductClick = (product) => {
    const path = `/product-details/${product.slug || product.id}`;
    navigate(path);
  };

  const scrollToProductsSection = () => {
    if (productsSectionRef.current) {
      const yOffset = isMobile ? -80 : -100;
      const y =
        productsSectionRef.current.getBoundingClientRect().top +
        window.pageYOffset +
        yOffset;

      // speed = 1 px per ms → constant speed
      // Example: 1000px distance = 1000ms (1s)
      smoothScrollTo(y, 2);
    }
  };


  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();

    if (pendingSearch.trim()) params.set("search", pendingSearch.trim());
    if (selectedCategory) params.set("category", selectedCategory);

    setSearchParams(params);
    setCurrentPage(1);

    // Scroll after search
    setTimeout(() => {
      scrollToProductsSection();
    }, 300);
  };

  // SIMPLE SOLUTION: Always scroll when category is clicked
  const handleCategorySelect = (categorySlug) => {
    const currentCategory = searchParams.get("category");

    // Track that we clicked a category
    lastClickedCategoryRef.current = categorySlug;

    const params = new URLSearchParams();

    if (searchTerm) params.set("search", searchTerm);

    // If clicking the same category, remove it (toggle behavior)
    if (currentCategory === categorySlug) {
      params.delete("category");
      setSelectedCategory(null);
    } else {
      params.set("category", categorySlug);
      setSelectedCategory(categorySlug);
    }

    setSearchParams(params);
    setCurrentPage(1);

    // FORCE SCROLL IMMEDIATELY - Don't wait for useEffect
    setTimeout(() => {
      scrollToProductsSection();
    }, 100);

    // Also force products refresh for same category
    if (currentCategory === categorySlug) {
      setLoading(true);
      setTimeout(() => {
        const forceRefreshProducts = async () => {
          try {
            const filters = {
              page: 1,
              per_page: productsPerPage
            };

            if (searchTerm) filters.search = searchTerm;
            // No category since we toggled it off

            const response = await getProductList(null, filters);

            if (response.status && response.data) {
              setProducts(response.data.products || response.data);
              setTotalProducts(response.data.total || response.data.length);
            }
          } catch (err) {
            console.error("Failed to fetch products:", err);
          } finally {
            setLoading(false);
          }
        };

        forceRefreshProducts();
      }, 150);
    }
  };

  // Handle slider category click
  const handleSliderCategoryClick = (categorySlug) => {
    handleCategorySelect(categorySlug);
  };

  // SIMPLE category click handler that always works
  const handleCategoryClick = (categorySlug) => {
    handleCategorySelect(categorySlug);
  };

  const totalPages = Math.ceil(totalProducts / productsPerPage);

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);

    // Scroll to top on page change
    setTimeout(() => {
      scrollToProductsSection();
    }, 200);
  };

  if (loading) {
    return <div className="container text-center py-5">Loading...</div>;
  }

  if (error) {
    return <div className="container text-center py-5 text-danger">{error}</div>;
  }

  return (
    <div ref={topRef}>
      <header className="page">
        <div className="page_main container-fluid">
          <div className="container">
            <h1 className="page_header">
              {location.pathname === '/medicine-by-disease'
                ? "Medicine By Disease"
                : jsonData?.top_banner?.title
              }
            </h1>
          </div>
        </div>
        <div className="container contact-hamburg">
          <ul className="page_breadcrumbs d-flex flex-wrap">
            <li className="page_breadcrumbs-item">
              <Link className="link" to="/">Home</Link>
            </li>
            <li className="page_breadcrumbs-item current">
              <span>Products</span>
            </li>
          </ul>
        </div>
      </header>

      {location.pathname === '/medicine-by-disease' && (
        <div className="category-carousel-wrapper tab-content container">
          {isMobile ? (
            <div className="category-mobile-list">
              {categories.map((category) => (
                <div key={category.id} className="category-mobile-item">
                  <div
                    className={`category-item ${selectedCategory === category.slug ? "active" : ""}`}
                    onClick={() => handleCategoryClick(category.slug)}
                  >
                    <div className="category-card-mobile">
                      {category.imageUrl && (
                        <div className="category-image-container">
                          <img src={category.imageUrl} alt={category.title} />
                        </div>
                      )}
                      <span className='category-text-mobile'>{category.title}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <Slider
              dots={false}
              infinite={false}
              speed={500}
              slidesToShow={5}
              arrows={true}
              slidesToScroll={2}
              responsive={[
                { breakpoint: 1400, settings: { slidesToShow: 6 } },
                { breakpoint: 1200, settings: { slidesToShow: 5 } },
                { breakpoint: 992, settings: { slidesToShow: 4 } },
                { breakpoint: 768, settings: { slidesToShow: 3 } }
              ]}
            >
              {categories.map((category) => (
                <div key={category.id} className="category-slide">
                  <div
                    className={`category-item ${selectedCategory === category.slug ? "active" : ""}`}
                    onClick={() => handleCategoryClick(category.slug)}
                  >
                    <div className="category-card">
                      {category.imageUrl && (
                        <img src={category.imageUrl} alt={category.title} />
                      )}
                      <span className='category-text'>{category.title}</span>
                    </div>
                  </div>
                </div>
              ))}
            </Slider>
          )}
        </div>
      )}

      {/* Products section with ref */}
      <div ref={productsSectionRef} className="shop-wrapper section--nopb">
        <div className="container d-flex flex-lg-row flex-wrap flex-column justify-content-between">
          <div className="shop_products d-flex flex-column col-lg-8">
            {products.length > 0 ? (
              <>
                {/* <div className="results-info mb-3 p-3 bg-light rounded">
                  <h5 className="mb-1">Showing {products.length} of {totalProducts} products</h5>
                  {(selectedCategory || searchTerm) && (
                    <p className="mb-0 text-muted small">
                      {selectedCategory && `Category: ${selectedCategory} `}
                      {searchTerm && `Search: "${searchTerm}"`}
                    </p>
                  )}
                </div> */}

                <ul className="shop_products-list">
                  {products.map((product) => (
                    <li key={product.id} className="shop_products-list_item">
                      <div className="wrapper d-flex flex-column" onClick={() => handleProductClick(product)} style={{ cursor: 'pointer' }}>
                        <div className="product-image popular_slider-slide swiper-slide" style={{ marginLeft: 0 }}>
                          <picture>
                            {product.default_image ? (
                              <img
                                className="lazy"
                                src={product.default_image}
                                alt={product.name}
                              />
                            ) : (
                              <img
                                className="lazy"
                                src="img/placeholder-product.jpg"
                                alt="No image available"
                              />
                            )}
                          </picture>
                        </div>
                        <div className="main d-flex flex-column">
                          <div className="main_rating">
                            <ul className="main_rating-stars d-flex align-items-center accent">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <li key={star} className="main_rating-stars_star">
                                  <i className={`icon-star${star <= Math.round(product.avg_rating) ? '_fill' : ''}`}></i>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="main_title">
                            {product.name?.toUpperCase()}
                          </div>
                          <div className="main_price">
                            {product.sale_price && product.sale_price < product.price ? (
                              <>
                                <span className="price price--old">₹{product.price}</span>
                                <span className="price price--new">₹{product.sale_price}</span>
                              </>
                            ) : (
                              <span className="price">₹{product.price}</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                {totalPages > 1 && (
                  <div className="pagination mt-4 d-flex justify-content-center flex-wrap">
                    <button
                      onClick={() => paginate(Math.max(1, currentPage - 1))}
                      disabled={currentPage === 1}
                      className="btn btn-outline-primary mx-1 mb-2"
                    >
                      &laquo; Previous
                    </button>

                    {(() => {
                      let startPage;

                      if (totalPages <= 5) {
                        startPage = 1;
                      } else if (currentPage <= 3) {
                        startPage = 1;
                      } else if (currentPage >= totalPages - 2) {
                        startPage = totalPages - 4;
                      } else {
                        startPage = currentPage - 2;
                      }

                      return Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                        const pageNumber = startPage + i;
                        if (pageNumber > totalPages || pageNumber < 1) return null;

                        return (
                          <button
                            key={pageNumber}
                            onClick={() => paginate(pageNumber)}
                            className={`btn mx-1 mb-2 ${currentPage === pageNumber ? 'btn-primary' : 'btn-outline-primary'}`}
                          >
                            {pageNumber}
                          </button>
                        );
                      });
                    })()}

                    <button
                      onClick={() => paginate(Math.min(totalPages, currentPage + 1))}
                      disabled={currentPage === totalPages}
                      className="btn btn-outline-primary mx-1 mb-2"
                    >
                      Next &raquo;
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-5">
                <h4>No products found</h4>
                <p className="text-muted">
                  {selectedCategory || searchTerm ?
                    `No products found for your selection. Try changing filters or search term.` :
                    `No products available at the moment.`
                  }
                </p>
              </div>
            )}
          </div>

          <div className="shop_aside col-lg-4">
            <div className="shop_aside-wrapper collapse show" id="shopFilters">
              <div className="shop_aside-block shop_aside-block--search">
                <h4 className="shop_aside-block_header d-flex align-items-center">
                  <span className="leaf">
                    <IoIosLeaf />
                  </span>
                  Search by Products
                </h4>
                <form className="form form--search" onSubmit={handleSearchSubmit}>
                  <input
                    className="field required"
                    type="text"
                    placeholder="Search..."
                    value={pendingSearch}
                    onChange={(e) => setPendingSearch(e.target.value)}
                  />
                  <button className="btn" type="submit">Search</button>
                </form>
              </div>


              <div className="shop_aside-block shop_aside-block--categories">
                <h4 className="shop_aside-block_header d-flex align-items-center">
                  <span className="leaf">
                    <IoIosLeaf />
                  </span>
                  Product By Disease
                </h4>
                <ul className="list">
                  {categories.map((category) => (
                    <li key={category.id} className="list-item d-flex align-items-center">
                      <input
                        type="radio"
                        id={`category-${category.id}`}
                        name="category"
                        onChange={() => handleCategorySelect(category.slug)}
                        checked={selectedCategory === category.slug}
                      />
                      <label htmlFor={`category-${category.id}`}>
                        {category.title.trim()}
                      </label>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <style jsx>{`
  .category-carousel-wrapper {
    padding: 0.5rem 0; 
  }
  .category-carousel-wrapper.tab-content.container {
    max-width: 1200px;
  }
  .category-slide {
    padding: 0 4px; 
  }

  .category-item {
    cursor: pointer;
    text-align: center;
    border-radius: 8px;
    transition: all 0.3s ease;
    padding: 10px;
  }

  .category-item:hover {
    transform: translateY(-2px);
    background-color: rgba(136, 183, 57, 0.1);
  }

  .category-card {
    width: 140px;         
    height: 150px;        
    padding: 0.5rem;       
    border-radius: 8px;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
    display: flex;
    background: #e3db56 !important;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    margin: auto;
    position: relative;
    overflow: hidden;
  }

  .category-card img {
    max-width: 100%;
    height: 80px;
    object-fit: contain;
    margin-bottom: 0.25rem;
  
  }

  .category-text {
    font-size: 18px !important;
    color: black !important;
    font-weight: 600 !important;
    white-space: nowrap;       
    overflow: hidden;          
    text-overflow: ellipsis;  
    text-align: center;
    max-width: 100%;
    display: block;
    transition: all 0.3s ease;
  }

  /* Active State - Jab category selected hai */
  .category-item.active .category-card {
    border: 3px solid #3a9693;
    background: #d4cc4a !important;
    box-shadow: 0 4px 12px rgba(58, 150, 147, 0.3);
  }

  // .category-item.active .category-card img {
  //   transform: scale(1.1);
  // }

  .category-item.active .category-text {
    color: #2a7a78 !important;
    font-weight: bold;
  }

  /* Hover Effect - Jab mouse category par hai */
  .category-item:hover .category-card {
    background: #d4cc4a !important;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    // transform: translateY(-3px);
  }

  // .category-item:hover .category-card img {
  //   transform: scale(1.08);
  // }

  .category-item:hover .category-text {
    color: #2a7a78 !important;
  }

  /* Active + Hover Combination */
  .category-item.active:hover .category-card {
    background: #c5bd42 !important;
    border: 3px solid #2a7a78;
    box-shadow: 0 6px 16px rgba(42, 122, 120, 0.4);
  
  }

  /* Optional: Add a subtle animation for active state */
  @keyframes activePulse {
    0% { box-shadow: 0 4px 12px rgba(58, 150, 147, 0.3); }
    50% { box-shadow: 0 4px 16px rgba(58, 150, 147, 0.5); }
    100% { box-shadow: 0 4px 12px rgba(58, 150, 147, 0.3); }
  }

  // .category-item.active .category-card {
  //   animation: activePulse 2s ease-in-out infinite;
  // }
  
  /* Mobile category list */
  .category-mobile-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 0 10px;
  }
  
  .category-mobile-item {
    width: 100%;
  }
  
  .category-card-mobile {
    width: 100%;
    padding: 1rem;
    border-radius: 12px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    display: flex;
    flex-direction: column;
    align-items: center;
    background: #e3db56 !important;
    transition: all 0.3s ease;
    margin: 0 auto;
    max-width: 300px;
    cursor: pointer;
    position: relative;
    overflow: hidden;
  }
  
  .category-image-container {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 80px;
    height: 80px;
    margin-bottom: 12px;
  }
  
  .category-card-mobile img {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
    transform: scale(1.05);
    transition: transform 0.3s ease;
  }
  
  .category-text-mobile {
    font-size: 14px;
    color: black;
    text-align: center;
    font-weight: 500;
    transition: all 0.3s ease;
  }
  
  /* Mobile Active State */
  .category-item.active .category-card-mobile {
    border: 3px solid #3a9693;
    background: #d4cc4a !important;
    box-shadow: 0 4px 12px rgba(58, 150, 147, 0.3);
    transform: scale(1.02);
  }

  .category-item.active .category-card-mobile img {
    transform: scale(1.1);
  }

  .category-item.active .category-text-mobile {
    color: #2a7a78 !important;
    font-weight: bold;
  }

  /* Mobile Hover Effects */
  .category-item:hover .category-card-mobile {
    background: #d4cc4a !important;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    transform: scale(1.01);
  }

  .category-item:hover .category-card-mobile img {
    transform: scale(1.08);
  }

  .category-item:hover .category-text-mobile {
    color: #2a7a78 !important;
  }

  /* Mobile Active + Hover */
  .category-item.active:hover .category-card-mobile {
    background: #c5bd42 !important;
    border: 3px solid #2a7a78;
    box-shadow: 0 6px 16px rgba(42, 122, 120, 0.4);
    transform: scale(1.02);
  }

  .category-item.active .category-card-mobile {
    animation: activePulse 2s ease-in-out infinite;
  }

  /* Results info styling */
  .results-info {
    background: #f8f9fa;
    padding: 10px 15px;
    border-radius: 8px;
    border-left: 4px solid #88b739;
  }
  
  @media (max-width: 768px) {
    .slick-prev,
    .slick-next {
      display: none !important;
    }
    
    .category-card {
      width: 120px !important;
      height: 130px !important;
    }
    
    .category-card img {
      height: 70px !important;
    }
    
    .category-text {
      font-size: 16px !important;
    }
  }
  
  @media (max-width: 480px) {
    .slick-prev, .slick-next {
      display: block !important;
      width: 24px;
      height: 24px;
      z-index: 2;
    }
    
    .category-card-mobile {
      padding: 0.8rem;
    }
    
    .category-image-container {
      width: 70px;
      height: 70px;
    }
    
    .category-card {
      width: 110px !important;
      height: 120px !important;
    }
    
    .category-card img {
      height: 60px !important;
    }
    
    .category-text {
      font-size: 14px !important;
    }
    
    .category-text-mobile {
      font-size: 13px;
    }
  }
`}</style>
    </div>
  );
}

export default ProductListing;

