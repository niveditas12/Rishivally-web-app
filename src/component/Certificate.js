import React, { useState, useEffect } from "react";
import { getCertificates } from "../API/Api";

const Certificate = () => {
    const [certificates, setCertificates] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [slidesToShow, setSlidesToShow] = useState(5); // Default value

    const sliderSettings = {
        dots: true,
        infinite: false,
        speed: 500,
        slidesToShow: slidesToShow, // Now dynamic
        slidesToScroll: 1,
        centerMode: false,
        focusOnSelect: true,
        cssEase: 'ease',
    };

    useEffect(() => {
        // Handle responsive slidesToShow
        const handleResize = () => {
            if (window.innerWidth <= 768) { // Mobile view
                setSlidesToShow(1);
            } else {
                setSlidesToShow(5); // Desktop view
            }
        };

        // Set initial value
        handleResize();
        
        // Add event listener
        window.addEventListener('resize', handleResize);
        
        // Cleanup
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useEffect(() => {
        const fetchCertificates = async () => {
            try {
                const response = await getCertificates();
                if (response.data && response.data.length > 0) {
                    setCertificates(response.data);
                } else {
                    setCertificates([]); 
                }
                setLoading(false);
            } catch (err) {
                console.error("Failed to fetch certificates:", err);
                setError(err.message);
                setLoading(false);
            }
        };

        fetchCertificates();
    }, []);

    const totalSlides = Math.ceil(certificates.length / sliderSettings.slidesToShow);
    const [currentIndex, setCurrentIndex] = useState(0);

    const paddedCertificates = [
        ...certificates,
        ...Array((sliderSettings.slidesToShow - (certificates.length % sliderSettings.slidesToShow)) % sliderSettings.slidesToShow)
            .fill(null) 
    ];

    const nextSlide = () => {
        setCurrentIndex((prev) =>
            Math.min(prev + sliderSettings.slidesToScroll, totalSlides - 1)
        );
    };

    const prevSlide = () => {
        setCurrentIndex((prev) =>
            Math.max(prev - sliderSettings.slidesToScroll, 0)
        );
    };

    if (loading) {
        return <div className="partners">Loading certificates...</div>;
    }

    return (
        <div className="partners">
            <section className="instagram section--nopt container">
                <div>
                    <div className="instagram_header">
                        <h2 className="popular_header-title">Certifications</h2>
                    </div>
                </div>

                {certificates.length === 0 ? (
                    <div>No certificates available at the moment.</div>
                ) : (
                    <>
                        <div className="certification-carousel" style={{ display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
                            <button className="prev" onClick={prevSlide} style={{ position: "absolute", left: "10px", zIndex: 10 }}>&#10094;</button>
                            
                            <div className="certification-images-wrapper" style={{ 
                                display: "flex", 
                                justifyContent: "center", 
                                gap: "10%",
                                width: '100%'
                            }}>
                                {paddedCertificates
                                    .slice(currentIndex * sliderSettings.slidesToShow, (currentIndex + 1) * sliderSettings.slidesToShow)
                                    .map((certificate, index) => (
                                        certificate && ( 
                                            <img 
                                                key={index} 
                                                className="certification-image" 
                                                src={certificate.imageUrl} 
                                                alt={`Certification ${index + 1}`} 
                                                style={{
                                                    width: sliderSettings.slidesToShow === 1 ? '100%' : 'auto',
                                                    maxWidth: '100%',
                                                    height: 'auto'
                                                }}
                                            />
                                        )
                                    ))}
                            </div>

                            <button className="next" onClick={nextSlide} style={{ position: "absolute", right: "10px", zIndex: 10 }}>&#10095;</button>
                        </div>

                        {sliderSettings.dots && totalSlides > 0 && (
                            <div className="pagination" style={{ textAlign: "center", marginTop: "10px" }}>
                                {Array.from({ length: totalSlides }).map((_, index) => (
                                    <span
                                        key={index}
                                        className={index === currentIndex ? "dot active" : "dot"}
                                        onClick={() => setCurrentIndex(index)}
                                        style={{
                                            cursor: "pointer",
                                            height: "10px",
                                            width: "10px",
                                            margin: "0 5px",
                                            backgroundColor: index === currentIndex ? "#000" : "#ccc",
                                            borderRadius: "50%",
                                            display: "inline-block"
                                        }}
                                    ></span>
                                ))}
                            </div>
                        )}
                    </>
                )}
            </section>
            
            <style jsx>{`
                @media (max-width: 768px) {
                    .certification-images-wrapper {
                        gap: 0 !important;
                    }
                    
                    .certification-image {
                        width: 54% !important;
                        padding: 0 20px;
                        box-sizing: border-box;
                    }
                    
                    .prev, .next {
                        font-size: 24px;
                        background: rgba(255,255,255,0.7);
                        border-radius: 50%;
                        width: 40px;
                        height: 40px;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        border: none;
                    }
                }
            `}</style>
        </div>
    );
};

export default Certificate;