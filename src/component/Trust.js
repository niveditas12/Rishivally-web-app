import React, { useState, useRef, useEffect } from 'react';
import homecarausel6 from '../../src/img/index2/review01.jpg';
import Slider from "react-slick";
import { getTestimonials } from '../API/Api';


const Trust = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [testimonials, setTestimonials] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const sliderRef = useRef(null);


    useEffect(() => {
        const fetchTestimonials = async () => {
            try {
                const response = await getTestimonials();
     

                if (response.status) {
                    setTestimonials(response.data);
                } else {
                    setError("Failed to load testimonials");
                }
            } catch (err) {
                console.error("Error fetching testimonials:", err);
                setError("Error loading testimonials");
            } finally {
                setLoading(false);
            }
        };

        fetchTestimonials();
    }, []);

    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
        beforeChange: (current, next) => setCurrentSlide(next),
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                },
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 1,
                },
            },
        ],
    };

    const handleDotClick = (index) => {
        setCurrentSlide(index);
        if (sliderRef.current) {
            sliderRef.current.slickGoTo(index);
        }
    };

    return (
        <div>
            <section className="reviews section--nopb">
                <div className="container">
                    <div className="reviews_header custom-main-padding">
                        <h2 className="reviews_header-title">Hear It From Our Customers</h2>
                        <p className="reviews_header-text">
                            Stories of individuals who have experienced the amazing benefits of Rishi Vally products                        </p>
                    </div>
                    <div className="reviews_slider swiper">
                        <div className="custom-main-padding">
                            <Slider ref={sliderRef} {...settings}>
                                {testimonials.map((testimonial, index) => (
                                    <div className="reviews_slider-slide" key={index}>
                                        <div className="reviews_slider-slide_wrapper d-flex flex-column align-items-center">
                                            <picture>
                                                {/* <source
                                                    data-srcset={testimonial.imageUrl?.replace(".jpg", ".webp") || homecarausel6.replace(".jpg", ".webp")}
                                                    srcSet={testimonial.imageUrl?.replace(".jpg", ".webp") || homecarausel6.replace(".jpg", ".webp")}
                                                    type="image/webp"
                                                /> */}
                                                <img
                                                    src={testimonial.imageUrl}
                                                    alt={testimonial.name}
                                                    className="avatar"
                                                    style={{ width: "100px", height: "100px", objectFit: "cover" }}
                                                />
                                            </picture>
                                            <ul className="rating d-flex align-items-center accent">
                                                {[...Array(5)].map((_, i) => (
                                                    <li className="rating_star" key={i}>
                                                        <i className="icon-star_fill"></i>
                                                    </li>
                                                ))}
                                            </ul>
                                            <div
                                                className="text"
                                                dangerouslySetInnerHTML={{ __html: testimonial.description }}
                                            />
                                            <h5 className="name">{testimonial.name}</h5>
                                            {testimonial.designation && (
                                                <p className="designation">{testimonial.designation}</p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </Slider>
                        </div>
                    </div>

                    <div className="custom-pagination-dots" style={{ marginTop: '20px', textAlign: 'center' }}>
                        {testimonials.map((_, index) => (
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
            </section>
        </div>
    );
}

export default Trust;
