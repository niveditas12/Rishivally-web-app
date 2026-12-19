import React, { useContext } from "react";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { CartContext } from "./CartContext ";
import { WishlistContext } from "./WishlistContext ";


const Wishlist = () => {
    const { wishlist, removeFromWishlist } = useContext(WishlistContext);
    const { addToCart, addingIds } = useContext(CartContext);

    const handleRemoveFromWishlist = (id, name) => {
        removeFromWishlist(id);
        toast.success(`${name} removed from wishlist`, {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
        });
    };

    const handleAddToCart = (product, e) => {
        if (e) {
            e.preventDefault();
            e.stopPropagation();
        }
        
        addToCart(product, e);
        toast.success(`${product.name} added to cart`, {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
        });
    };

    const handleClearAll = () => {
        if (wishlist.length === 0) return;

        toast.info(
            <div>
                <p className="clear-item">Clear all items from wishlist?</p>
                <div className="toast-actions">
                    <button
                        className="btn btn--outline btn--small mr-2"
                        onClick={() => {
                            wishlist.forEach(item => removeFromWishlist(item.id));
                            toast.dismiss();
                            toast.success("Wishlist cleared successfully");
                        }}
                    >
                        Confirm
                    </button>
                    <button
                        className="btn btn--green btn--small"
                        onClick={() => toast.dismiss()}
                    >
                        Cancel
                    </button>
                </div>
            </div>,
            {
                position: "top-center",
                autoClose: false,
                closeButton: false,
                draggable: false,
                closeOnClick: false,
            }
        );
    };

    return (
        <div className="wishlist-page">
            <ToastContainer />
            <header className="page">
                <div className="page_main container-fluid">
                    <div className="container">
                        <h1 className="page_header">Wishlist</h1>
                    </div>
                </div>
                <div className="container contact-hamburg">
                    <ul className="page_breadcrumbs d-flex flex-wrap">
                        <li className="page_breadcrumbs-item">
                            <a className="link" href="/">Home</a>
                        </li>
                        <li className="page_breadcrumbs-item current">
                            <span>Wishlist</span>
                        </li>
                    </ul>
                </div>
            </header>

            <div className="products section--nopb">
                <div className="container">
                    {wishlist.length === 0 ? (
                        <div className="empty-wishlist text-center py-5">
                            <div className="empty-icon mb-3">
                                <i className="icon-heart" style={{ fontSize: "3rem", opacity: 0.3 }}></i>
                            </div>
                            <h3 className="mb-2">Your wishlist is empty</h3>
                            <p className="mb-4">Start adding items to your wishlist!</p>
                            {/* <a href="/products" className="btn btn--green">Browse Products</a> */}
                        </div>
                    ) : (
                        <>
                            <div className="wishlist-header mb-4 d-flex justify-content-between align-items-center">
                                <h3>Your Wishlist ({wishlist.length} items)</h3>
                                <button
                                    className="btn btn--outline btn--small"
                                    onClick={handleClearAll}
                                    disabled={wishlist.length === 0}
                                >
                                    Clear All
                                </button>
                            </div>
                            <ul className="products_list d-sm-flex flex-wrap">
                                {wishlist.map((item) => (
                                    <li className="products_list-item col-sm-6 col-lg-4 col-xl-3" key={item.id}>
                                        <div className="products_list-item_wrapper d-flex flex-column">
                                            <div className="media">
                                                <picture>
                                                    <source srcSet={item.webp} type="image/webp" />
                                                    <img
                                                        className="lazy preview"
                                                        src={item.image}
                                                        alt={item.name}
                                                        loading="lazy"
                                                    />
                                                </picture>
                                                
                                                {item.isOnSale && (
                                                    <span className="label sale-badge">Sale</span>
                                                )}
                                            </div>

                                            <div className="main d-flex flex-column align-items-center justify-content-between">
                                                <div className="main_rating">
                                                    <ul className="main_rating-stars d-flex align-items-center justify-content-center accent">
                                                        {[...Array(5)].map((_, index) => (
                                                            <li key={index} className="main_rating-stars_star">
                                                                <i className={index < item.rating ? "icon-star_fill" : "icon-star"}></i>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>

                                                <h4 className="main_title">{item.name}</h4>

                                                <div className="main_price">
                                                    {item.oldPrice ? (
                                                        <>
                                                            <span className="price price--old">₹{item.oldPrice.toFixed(2)}</span>
                                                            <span className="price price--new">₹{item.newPrice.toFixed(2)}</span>
                                                        </>
                                                    ) : (
                                                        <span className="price">₹{item.price.toFixed(2)}</span>
                                                    )}
                                                </div>

                                                <div className="product-actions mt-2 d-flex gap-2">
                                                    <button 
                                                        className="btn btn--green btn--small"
                                                        onClick={(e) => handleAddToCart(item, e)}
                                                        disabled={addingIds.has(item.id)}
                                                    >
                                                        {addingIds.has(item.id) ? 'Adding...' : 'Add to Cart'}
                                                    </button>
                                                    <button
                                                        className="btn btn--outline btn--small"
                                                        onClick={(e) => {
                                                            e.preventDefault();
                                                            e.stopPropagation();
                                                            handleRemoveFromWishlist(item.id, item.name);
                                                        }}
                                                    >
                                                        Remove
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Wishlist;