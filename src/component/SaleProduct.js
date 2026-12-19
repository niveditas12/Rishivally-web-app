import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const products = [
  {
    id: 1,
    name: "High CBD 50 Oil",
    image: "high_cbd_oil.png",
    price: 5.99,
    oldPrice: 7.97,
    onSale: true,
  },
  {
    id: 2,
    name: "Tangerine Dream",
    image: "tangerine_dream.png",
    price: 7.97,
    onSale: false,
  },
  {
    id: 3,
    name: "Bruce Banner",
    image: "bruce_banner.png",
    price: 2.99,
    oldPrice: 5.67,
    onSale: true,
  },
  {
    id: 4,
    name: "Tangerine Dream Oil",
    image: "tangerine_dream_oil.png",
    price: 5.88,
    onSale: false,
  },
  {
    id: 5,
    name: "Blue Dream",
    image: "blue_dream.png",
    price: 6.99,
    oldPrice: 8.99,
    onSale: true,
  },
];

const SaleProduct = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: true,

  };

  return (
    <div className="main-shop">
      <div className="container">
        <div className="sale-page-shop">
          <h2 className="sale-heading-shop">Items on Sale</h2>
          <Slider {...settings} className="sale-carousel-shop">
            {products.map((product) => (
              <div key={product.id} className="sale-card-shop">
                {product.onSale && <span className="sale-badge-shop">Sale</span>}
                <img src={product.image} alt={product.name} className="product-image-shop" />
                <h3 className="product-name-shop">
                  {product.name?.toUpperCase()}
                </h3>
                <p className="product-price-shop">
                  {product.oldPrice && <span className="old-price-shop">${product.oldPrice}</span>} ${product.price}
                </p>
                <button className="add-to-cart-shop">Add to Cart</button>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
};

export default SaleProduct;
