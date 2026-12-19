import React, { useState, useEffect } from 'react';
import { getCountDownProducts } from '../API/Api';
import { useNavigate } from 'react-router-dom';

const Promo = () => {
  const [product, setProduct] = useState(null);
  const [timeLeft, setTimeLeft] = useState({
    days: '00',
    hours: '00',
    minutes: '00',
    seconds: '00',
  });
  const navigate = useNavigate();

  const calculateTimeLeft = (targetDate) => {
    const now = new Date();
    const difference = new Date(targetDate) - now;

    if (difference > 0) {
      return {
        days: String(Math.floor(difference / (1000 * 60 * 60 * 24))).padStart(2, '0'),
        hours: String(Math.floor((difference / (1000 * 60 * 60)) % 24)).padStart(2, '0'),
        minutes: String(Math.floor((difference / 1000 / 60) % 60)).padStart(2, '0'),
        seconds: String(Math.floor((difference / 1000) % 60)).padStart(2, '0'),
      };
    }

    return {
      days: '00',
      hours: '00',
      minutes: '00',
      seconds: '00',
    };
  };

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await getCountDownProducts();
        setProduct(res.data);
      } catch (error) {
        console.error('Failed to fetch countdown product:', error);
      }
    };

    fetchProduct();
  }, []);

  useEffect(() => {
    if (!product?.count_down_date) return;
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(product.count_down_date));
    }, 1000);

    return () => clearInterval(timer);
  }, [product]);

  if (!product) return null;

  return (
    <div className="promo">
      <div className="container ">
        <div className="custom-main-padding d-lg-flex">
          <div className="wrapper col-lg-6">
            <div className="promo_header">
              <h1 className="promo_header-title custom-main-padding-web">
                {product.name?.toUpperCase()}
              </h1>
              <div
                className="promo_header-text"
                dangerouslySetInnerHTML={{ __html: product.short_description }}
              />
            </div>
            <div className="promo_price">
              {product.sale_price > 0 ? (
                <>
                  <span className="price price--old">₹{product.price}</span>
                  <span className="price price--new">₹{product.sale_price}</span>
                </>
              ) : (
                <span className="price price--new">₹{product.price}</span>
              )}
            </div>
            <div className="promo_timer d-flex">
              <div className="timer_block" data-label="Days">
                <span className="timer_block-number">{timeLeft.days}</span>
              </div>
              <div className="timer_block" data-label="Hours">
                <span className="timer_block-number">{timeLeft.hours}</span>
              </div>
              <div className="timer_block" data-label="Mins">
                <span className="timer_block-number">{timeLeft.minutes}</span>
              </div>
              <div className="timer_block" data-label="Secs">
                <span className="timer_block-number">{timeLeft.seconds}</span>
              </div>
            </div>

            <button
              className="promo_btn btn hero_content-btn btn hero_content_mobile"
              onClick={() => navigate(`/product-details/${product.slug}`)}
            >
              Shop Now
            </button>
          </div>
          <div className="promo media col-lg-4">
            <picture>
              <img
                src={product.default_image}
                alt={product.name}
                className="img-fluid"
                loading="lazy"
              />
            </picture>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Promo;