import React, { useState, useRef, useEffect } from 'react';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { getFaqs } from '../API/Api';

const Effect = ({ images = [] }) => {
    const [openItem, setOpenItem] = useState(null);
    const [currentSlide, setCurrentSlide] = useState(0);
    const [faqs, setFaqs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const sliderRef = useRef(null);


    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
        beforeChange: (_, next) => setCurrentSlide(next),
    };

    const toggleItem = (itemId) => {
        setOpenItem((prev) => (prev === itemId ? null : itemId));
    };

    const handleDotClick = (index) => {
        setCurrentSlide(index);
        sliderRef.current?.slickGoTo(index);
    };

    useEffect(() => {
        const fetchFaqs = async () => {
            try {
                const response = await getFaqs();
                if (response.status && response.data) {
                    setFaqs(response.data);
                }
                setLoading(false);
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };

        fetchFaqs();
    }, []);

    return (
        <section className="faq section--nopb">
            <div className="container d-flex flex-column flex-lg-row faq-space-top">
                <div className="faq_media custom-main-padding" style={{ flex: '0 0 50%', position: 'relative' }}>
                    <Slider ref={sliderRef} {...settings}>
                        {images.map((img, index) => (
                            <div key={index}>
                                <img src={img} alt={`Effect ${index + 1}`} loading="lazy" className='faq-media' />
                            </div>
                        ))}
                    </Slider>
                </div>
                <div className="faq_main col-xl-6 custom-main-padding" style={{ flex: '0 0 50%' }}>
                    <div className="faq_main-header custom-mobile-top">
                        <h2 className="faq_main-header_title">Find answers to your most common questions</h2>
                        <p className="faq_main-header_text">
                            Get detailed information about our products, ingredients, sustainability practices, and how Rishi Vally can help you achieve holistic well-being.
                        </p>
                    </div>

                    <div className="accordion">
                    {faqs.slice(0, 5).map((faq) => (
                            <div className="accordion_component-item" key={faq.id}>
                                <h4
                                    className="accordion_component-item_header d-flex justify-content-between align-items-center"
                                    onClick={() => toggleItem(faq.id)}
                                    style={{
                                        cursor: 'pointer',
                                        color: openItem === faq.id ? '#214842' : '',
                                    }}
                                >
                                    {faq.title}
                                    <span className="wrapper">
                                        <i className={`icon-caret_down icon ${openItem === faq.id ? 'rotate' : ''}`}></i>
                                    </span>
                                </h4>
                                {openItem === faq.id && (
                                    <div
                                        className="accordion_component-item_body"
                                        dangerouslySetInnerHTML={{ __html: faq.description }}
                                    />
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Effect;
