import React, { useState, useEffect } from 'react';
import { getFaqs } from '../API/Api';
import { FaChevronUp, FaChevronDown } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

const FaqBanner = () => {
    const [faqs, setFaqs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const navigate = useNavigate();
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

    const toggleAccordion = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <div>
            <header className="page">
                <div className="page_main container-fluid">
                    <div className="container">
                        <h1 className="page_header">FAQs</h1>
                    </div>
                </div>
                <div className="container contact-hamburg">
                    <ul className="page_breadcrumbs d-flex flex-wrap">
                        <li className="page_breadcrumbs-item">
                            <Link className="link" to="/">Home</Link>
                        </li>
                        <li className="page_breadcrumbs-item current">
                            <span>FAQs</span>
                        </li>
                    </ul>
                </div>
            </header>

            <div className="accordion section">
                <div className="container">
                    <div className="accordion_component" id="accordionComponent">
                        {loading && <p>Loading FAQs...</p>}
                        {error && <p>Error: {error}</p>}
                        {faqs.map((faq, index) => (
                            <div className="accordion_component-item" key={faq.id}>
                                <h4
                                    className={`accordion_component-item_header d-flex justify-content-between align-items-center ${activeIndex === index ? '' : 'collapsed'}`}
                                    onClick={() => toggleAccordion(index)}
                                    style={{ cursor: 'pointer' }}
                                >
                                    {faq.title}
                                    <span className="wrapper">
                                        {activeIndex === index ? (
                                            <FaChevronUp className="icon" />
                                        ) : (
                                            <FaChevronDown className="icon" />
                                        )}
                                    </span>
                                </h4>
                                <div
                                    id={`item-${faq.id}`}
                                    className={`accordion-collapse collapse ${activeIndex === index ? 'show' : ''}`}
                                    data-bs-parent="#accordionComponent"
                                >
                                    <div
                                        className="accordion_component-item_body faq-break"
                                        dangerouslySetInnerHTML={{ __html: faq.description }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <h2 style={{ textAlign: "center" }}>
                Still have questions? Contact us today, and we will be happy to assist you.
            </h2>

            <div className='faq-button'>
                <button
                    className="promo_btn btn hero_content-btn btn hero_content_mobile"
                    onClick={() => navigate('/contact')}
                >
                    Contact Us
                </button>
            </div>
        </div>
    );
};

export default FaqBanner;