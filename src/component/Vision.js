import React from "react";
import Visionimg from "../../src/img/Mask Group-1.png";

const Vision = () => {
    return (
        <div className="vision-container">
            <div className="vision-image vision-left" style={{ flex: 5}}>
                <img
                    src={Visionimg}
                    alt="Wellness"
                    className="img-fluid"
                    loading="lazy"
                    style={{ zIndex: 999, position: "relative" }}
                />
            </div>
            <div className="vision-content vision-containerss web-left-space" style={{ flex: 9 }}>
                <h2 style={{color:'white' }}>Our Vision</h2>
                <p >
                    At RishiVally, we believe real wellness starts from within. We use
                    ancient Ayurvedic knowledge combined with modern science to create
                    products that promote balance, energy, and overall well-being.
                </p>
                <p >
                    Rishi Vally Herbal is special because it combines ancient wisdom,
                    expert knowledge, and a broad understanding of herbal medicine.
                </p>
                <p >
                    Our products are based on traditional Ayurvedic texts like the Charaka
                    Samhita and Nagarjun Tantra, which have been passed down for
                    centuries.
                </p>
                <p >
                    The guidance of our first Guru, Swami Purnanand Ashram Ji Maharaj, a
                    respected Ayurvedic teacher, adds authenticity to our work.
                </p>
                <p >
                    With the support of other experienced Gurus like Swami
                    Nikhileshwaranand Ji Maharaj and other Ayurvedic experts of India,
                    Rishi Vally Herbal combines traditional teachings with modern
                    practices to offer natural, effective remedies.
                </p>
            </div>
        </div>
    );
};

export default Vision;
