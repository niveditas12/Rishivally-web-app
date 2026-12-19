import React, { useState, useEffect } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import team1 from '../../src/img/Frame 1000006129.png';
import team2 from '../../src/img/Frame 1000006131.png';
import team3 from '../../src/img/awards.mp4';

const Award = () => {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= 768);
        };

        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const sliderSettings = {
        dots: true,
        infinite: false,
        speed: 500,
        slidesToShow: isMobile ? 1 : 5,
        slidesToScroll: 1,
        centerMode: isMobile, 
        centerPadding: "0", 
        focusOnSelect: true,
        cssEase: "ease",
        responsive: [
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    centerMode: true,
                    centerPadding: "0"
                }
            }
        ]
    };

    const posts = [
        { id: 1, imgSrc: team1, type: "image" },
        { id: 2, imgSrc: team3, type: "video" },
        { id: 3, imgSrc: team2, type: "image" },
    ];

    return (
        <section className="latest section awardbg">
            <div className="container">
                <h2 className="latest_header" style={{ color: "white" }}>Awards</h2>
                <Slider {...sliderSettings}>
                    {posts.map((post) => (
                        <div key={post.id} data-order={post.id}>
                            <div className="latest_posts-post_wrapper">
                                <div className="media media-award" style={{ 
                                    marginRight: isMobile ? "0" : "10px",
                                    display: "flex",
                                    justifyContent: "center"
                                }}>
                                    {post.type === "video" ? (
                                        <video 
                                            controls 
                                            autoPlay 
                                            muted 
                                            loop
                                            style={{
                                                width: isMobile ? "54%" : "auto",
                                                maxWidth: "100%",
                                                height: "auto"
                                            }}
                                        >
                                            <source src={post.imgSrc} type="video/mp4" />
                                            Your browser does not support the video tag.
                                        </video>
                                    ) : (
                                        <img 
                                            src={post.imgSrc} 
                                            alt={`Award ${post.id}`} 
                                            style={{
                                                width: isMobile ? "80%" : "auto",
                                                maxWidth: "100%",
                                                height: "auto"
                                            }}
                                        />
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </Slider>
            </div>

            <style jsx>{`
                @media (max-width: 768px) {
                    .slick-slide {
                        display: flex !important;
                        justify-content: center;
                    }
                    
                    .media-award {
                        width: 100%;
                        display: flex;
                        justify-content: center;
                    }
                    
                    .slick-list {
                        overflow: visible;
                    }
                }
            `}</style>
        </section>
    );
};

export default Award;