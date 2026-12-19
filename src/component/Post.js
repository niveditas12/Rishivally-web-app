import React, { useState,useEffect } from "react";
import team1 from '../../src/img/Frame 1000006129.png';
import team2 from '../../src/img/Frame 1000006131.png';
import team3 from '../../src/img/awards.mp4';
import insta1 from '../../src/img/logobelow/1.png';
import insta2 from '../../src/img/logobelow/2.png';
import insta3 from '../../src/img/logobelow/3.png';
import insta4 from '../../src/img/logobelow/4.png';
import insta5 from '../../src/img/logobelow/5.png';
import insta6 from '../../src/img/logobelow/6.png';
import insta7 from '../../src/img/logobelow/7.png';
import insta8 from '../../src/img/logobelow/8.png';
import insta9 from '../../src/img/logobelow/10.png';
import insta10 from '../../src/img/logobelow/11.png';
import insta11 from '../../src/img/logobelow/12.png';
import insta12 from '../../src/img/logobelow/13.png';
import insta13 from '../../src/img/logobelow/14.png';
import insta14 from '../../src/img/logobelow/15.png';
import insta15 from '../../src/img/logobelow/16.png';
import Slider from "react-slick";
import { getCertificates } from "../API/Api";

const Post = () => {
     const [certificates, setCertificates] = useState([]);
        const [loading, setLoading] = useState(true);
        const [error, setError] = useState(null);

    const posts = [
        { id: 1, imgSrc: team1, type: "image" },
        { id: 3, imgSrc: team3, type: "video" },
        { id: 2, imgSrc: team2, type: "image" },
    ];

    const certifications = [insta1, insta2, insta3, insta4, insta5, insta6, insta7, insta8, insta9, insta10, insta11, insta12, insta13, insta14, insta15];
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextSlide = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 5 < certifications.length ? prevIndex + 5 : 0));
    };
    
    const prevSlide = () => {
        setCurrentIndex((prevIndex) => (prevIndex - 5 >= 0 ? prevIndex - 5 : certifications.length - (certifications.length % 5 || 5)));
    };
    
    const sliderSettings = {
        dots: true,
        infinite: false, 
        speed: 500,
        slidesToShow: 5, 
        slidesToScroll: 1, 
        centerMode: false,
        focusOnSelect: true,
        cssEase: 'ease',
    };
    const paddedCertifications = [
        ...certifications,
        ...Array(5 - (certifications.length % 5)).fill(certifications[certifications.length - 1])
    ];
    const totalSlides = Math.ceil(certifications.length / 5);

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

          const paddedCertificates = [
        ...certificates,
        ...Array((sliderSettings.slidesToShow - (certificates.length % sliderSettings.slidesToShow)) % sliderSettings.slidesToShow)
            .fill(null) 
    ];

    
    if (loading) {
        return <div className="partners">Loading certificates...</div>;
    }


    return (
        <>

            <section className="latest section awardbg">
                <div className="container">
                    <h2 className="latest_header" style={{ color: 'white' }}>Awards</h2>
                    <Slider {...sliderSettings}>
                        {posts.map((post) => (
                            <div key={post.id} className="" data-order={post.id}>
                                <div className="latest_posts-post_wrapper">
                                    <div className="media media-award" style={{ marginRight: "10px" }}>
                                        {post.type === "video" ? (
                                            <video className="" controls autoPlay muted loop>
                                                <source src={post.imgSrc} type="video/mp4" />
                                                Your browser does not support the video tag.
                                            </video>
                                        ) : (
                                            <img className="" src={post.imgSrc} alt={`Award ${post.id}`} />
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </Slider>
                </div>
            </section>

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
                            
                            <div className="certification-images-wrapper" style={{ display: "flex", justifyContent: "center", gap: "10%" }}>
                                {paddedCertificates
                                    .slice(currentIndex * sliderSettings.slidesToShow, (currentIndex + 1) * sliderSettings.slidesToShow)
                                    .map((certificate, index) => (
                                        certificate && ( 
                                            <img 
                                                key={index} 
                                                className="certification-image" 
                                                src={certificate.imageUrl} 
                                                alt={`Certification ${index + 1}`} 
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

        </>
    );
};

export default Post;
