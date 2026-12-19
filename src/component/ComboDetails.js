import React, { useState, useEffect, useContext } from "react";
import { getComboBySlug } from "../API/Api";
import { useParams } from "react-router-dom";
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { CartContext } from "./CartContext ";
import { Link } from "react-router-dom";

const ComboDetails = () => {
    const { slug } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedProducts, setSelectedProducts] = useState([]);
    const [popupMessage, setPopupMessage] = useState("");
    const { cart, addToCart, removeFromCart, updateQuantity, saveCart } = useContext(CartContext);
    
    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await getComboBySlug(slug);
                setProduct(response.data);
                if (response.data?.combo_products) {
                    setSelectedProducts(response.data.combo_products.map(p => ({
                        ...p,
                        quantity: 1
                    })));
                }
            } catch (err) {
                setError("Failed to load product details.");
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [slug]);

    const handleProductSelect = (product) => {
        setSelectedProducts(prev =>
            prev.some(p => p.id === product.id)
                ? prev.filter(p => p.id !== product.id)
                : [...prev, { ...product, quantity: 1 }]
        );
    };

    const updateProductQuantity = (productId, newQuantity) => {
        if (newQuantity > 25) {
            setPopupMessage("For bulk orders, reach out to our business team at +91 99535 18616");
            setTimeout(() => setPopupMessage(''), 5000);
            return;
        }

        setSelectedProducts(prev =>
            prev.map(product =>
                product.id === productId
                    ? { ...product, quantity: Math.max(1, newQuantity) }
                    : product
            )
        );
    };

    const handleQuantityChange = (productId, change) => {
        const product = selectedProducts.find(p => p.id === productId);
        if (product) {
            const newQuantity = product.quantity + change;
            updateProductQuantity(productId, newQuantity);
        }
    };

    const calculateTotal = () => {
        return selectedProducts.reduce((sum, product) => {
            const price = parseFloat(product.sale_price || product.price) || 0;
            const quantity = parseInt(product.quantity) || 1;
            return sum + (price * quantity);
        }, 0);
    };

    const handleAddToCart = () => {
        if (selectedProducts.length === 0) {
            toast.error("Please select at least one product");
            return;
        }

        try {
            const batchUpdate = selectedProducts.reduce((acc, product) => {
                const existingItem = acc.find(item => item.id === product.id);

                if (existingItem) {
                    // Check if total quantity would exceed 25
                    const totalQuantity = existingItem.quantity + (product.quantity || 1);
                    if (totalQuantity > 25) {
                        setPopupMessage("For bulk orders, reach out to our business team at +91 99535 18616");
                        setTimeout(() => setPopupMessage(''), 5000);
                        return acc;
                    }

                    return acc.map(item =>
                        item.id === product.id
                            ? { ...item, quantity: totalQuantity }
                            : item
                    );
                }

                return [...acc, {
                    id: product.id,
                    name: product.name,
                    price: product.sale_price || product.price,
                    image: product.default_image,
                    slug: product.slug,
                    quantity: product.quantity || 1
                }];
            }, [...cart]);

            saveCart(batchUpdate);

            toast.success(`${selectedProducts.length} items added to cart!`);
        } catch (error) {
            console.error("Failed to add items to cart:", error);
            toast.error("Failed to add items to cart");
        }
    };

    if (loading) return <div className="text-center py-5">Loading...</div>;
    if (error) return <div className="text-center py-5 text-danger">{error}</div>;
    if (!product) return <div className="text-center py-5">Product not found</div>;

    return (
        <>
            {popupMessage && <div className="custom-popup">{popupMessage}</div>}

            <header className="page">
                <div className="page_main container-fluid">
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
                            {!loading && product && (
                                <span>{product.name}</span>
                            )}
                        </li>
                    </ul>
                </div>
            </header>

            <div className="shop-wrapper section--nopb">
                <div className="container d-flex flex-lg-row flex-wrap flex-column justify-content-between">
                    <div className="shop_products d-flex flex-column">
                        {product.combo_products?.length > 0 ? (
                            <ul className="shop_products-list d-sm-flex flex-wrap">
                                {product.combo_products.map((combo) => (
                                    <li key={combo.id} className="shop_products-list_item col-sm-6 col-md-4 col-lg-6 col-xl-4">
                                        <div className="wrapper d-flex flex-column">
                                            <div className="media position-relative">
                                                <input
                                                    type="checkbox"
                                                    className="form-check-input position-absolute m-2"
                                                    style={{ top: 0, left: 0, zIndex: 2 }}
                                                    checked={selectedProducts.some(p => p.id === combo.id)}
                                                    onChange={() => handleProductSelect(combo)}
                                                />
                                                <picture>
                                                    <img
                                                        className="lazy"
                                                        src={combo.default_image || "img/placeholder-product.jpg"}
                                                        alt={combo.name}
                                                    />
                                                </picture>
                                            </div>
                                            <div className="main d-flex flex-column">
                                                <div className="main_rating">
                                                    <ul className="main_rating-stars d-flex align-items-center accent">
                                                        {[1, 2, 3, 4, 5].map((star) => (
                                                            <li key={star} className="main_rating-stars_star">
                                                                <i className="icon-star_fill"></i>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                                <a className="main_title" href={`/product-details/${combo.slug}`}>
                                                    {combo.name}
                                                </a>
                                                <div className="main_price">
                                                    {combo.sale_price && combo.sale_price < combo.price ? (
                                                        <>
                                                            <span className="price price--old">₹{Number(combo.price).toFixed(2)}</span>
                                                            <span className="price price--new">₹{Number(combo.sale_price).toFixed(2)}</span>
                                                        </>
                                                    ) : (
                                                        <span className="price">₹{Number(combo.price).toFixed(2)}</span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <div className="text-center py-5">No combo products found</div>
                        )}
                    </div>

                    <div className="shop_aside">
                        <div className="shop_aside-wrapper collapse show" id="shopFilters">
                            <div className="shop_aside-block shop_aside-block--selected">
                                <h4 className="shop_aside-block_header d-flex align-items-center select-top">
                                    <span className="leaf"></span>
                                    Selected Products ({selectedProducts.length})
                                </h4>
                                {selectedProducts.length > 0 ? (
                                    <>
                                        <ul className="selected-products-list">
                                            {selectedProducts.map(product => (
                                                <li key={product.id} className="selected-product">
                                                    <div className="selected-product-image-wrapper">
                                                        <img
                                                            className="selected-product-image"
                                                            src={product.default_image || "img/placeholder-product.jpg"}
                                                            alt={product.name}
                                                        />
                                                    </div>
                                                    <div className="selected-product-details">
                                                        <div className="selected-product-name">{product.name}</div>
                                                        <div className="selected-product-price">
                                                            ₹{Number(product.sale_price || product.price).toFixed(2)}
                                                        </div>
                                                        <div className="selected-product-quantity">
                                                            <button
                                                                className="quantity-btn minus"
                                                                onClick={() => handleQuantityChange(product.id, -1)}
                                                            >
                                                                -
                                                            </button>
                                                            <span className="quantity-value">{product.quantity}</span>
                                                            <button
                                                                className="quantity-btn plus"
                                                                onClick={() => handleQuantityChange(product.id, 1)}
                                                            >
                                                                +
                                                            </button>
                                                        </div>
                                                    </div>
                                                </li>
                                            ))}
                                        </ul>
                                        <div className="selected-products-total">
                                            <div className="total-label">Total:</div>
                                            <div className="total-price">₹{calculateTotal().toFixed(2)}</div>
                                        </div>
                                        <div className="add-to-cart-wrapper mt-3" style={{ paddingBottom: 20 }}>
                                            <button
                                                className="btn btn-primary w-100"
                                                onClick={handleAddToCart}
                                            >
                                                Add to Cart
                                            </button>
                                        </div>
                                    </>
                                ) : (
                                    <p className="no-selected">No products selected</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ComboDetails;