import React from 'react';
import { Link } from 'react-router-dom';
import { getProductList } from '../API/Api';

const CategoryDescription = () => {
    const [products, setProducts] = React.useState([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await getProductList();
                if (response.status) {
                    setProducts(response.data);
                }
            } catch (error) {
                console.error("Error fetching products:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    if (loading) {
        return <div className="text-center py-5">Loading products...</div>;
    }

    return (
        <div>
            <header className="page">
                <div className="page_main container-fluid">
                    <div className="container">
                        <h1 className="page_header">Category Descriptions</h1>
                    </div>
                </div>
                <div className="container contact-hamburg">
                    <ul className="page_breadcrumbs d-flex flex-wrap">
                        <li className="page_breadcrumbs-item">
                            <Link className="link" to="/">Home</Link>
                        </li>
                        <li className="page_breadcrumbs-item current">
                            <span>Single Category</span>
                        </li>
                    </ul>
                </div>
            </header>

            <div className="shop_products">
                <div className="container category_top">
                    <div className="row justify-content-center">
                        {products.map((product) => (
                            <div key={product.id} className="col-sm-10 col-md-8 col-lg-6 col-xl-4 mb-4">
                                <div className="shop_products-list_item" data-order={product.id}>
                                    <div className="wrapper d-flex flex-column h-100">
                                        <div className="media position-relative">
                                            {product.sale_price && product.sale_price !== product.price && (
                                                <span className="sale d-flex align-items-center justify-content-center">
                                                    {Math.round(100 - (product.sale_price / product.price * 100))}%
                                                </span>
                                            )}
                                            <div className="overlay d-flex flex-column align-items-center justify-content-center">
                                                <ul className="action d-flex align-items-center justify-content-center">
                                                    <li className="list-item">
                                                        <a className="action_link d-flex align-items-center justify-content-center" href="#">
                                                            <i className="icon-basket"></i>
                                                        </a>
                                                    </li>
                                                    <li className="list-item">
                                                        <a className="action_link d-flex align-items-center justify-content-center" href="#" data-role="wishlist">
                                                            <i className="icon-heart"></i>
                                                        </a>
                                                    </li>
                                                    <li className="list-item">
                                                        <a className="action_link d-flex align-items-center justify-content-center" href="#" data-trigger="view">
                                                            <i className="icon-eye"></i>
                                                        </a>
                                                    </li>
                                                </ul>
                                            </div>
                                            <picture>
                                                {product.default_image ? (
                                                    <img
                                                        className="lazy img-fluid"
                                                        src={product.default_image}
                                                        alt={product.name}
                                                    />
                                                ) : (
                                                    <img
                                                        className="lazy img-fluid"
                                                        src="img/placeholder-product.jpg"
                                                        alt={product.name}
                                                    />
                                                )}
                                            </picture>
                                        </div>
                                        <div className="main d-flex flex-column p-3 text-left">
                                            <div className="main_rating mb-2">
                                                <ul className="main_rating-stars d-flex align-items-center accent">
                                                    {[1, 2, 3, 4, 5].map((star) => (
                                                        <li key={star} className="main_rating-stars_star">
                                                            <i className="icon-star"></i>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                            <h4 className="product-title font-weight-bold mb-2">
                                                {product.name?.toUpperCase()}
                                            </h4>
                                            {/* <p className="product-description text-muted mb-3">
                                                {product.short_description || product.description || 'No description available'}
                                            </p> */}
                                            <p
                                                className="product-description text-muted mb-3"
                                                dangerouslySetInnerHTML={{
                                                    __html: product.short_description || product.description || '',
                                                }}
                                            />

                                            <div className="main_price mt-auto">
                                                {product.sale_price && product.sale_price !== product.price ? (
                                                    <>
                                                        <span className="price price--old mr-2">₹{product.price}</span>
                                                        <span className="price price--new">₹{product.sale_price}</span>
                                                    </>
                                                ) : (
                                                    <span className="price">₹{product.price}</span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CategoryDescription;