import React from 'react';
import { Link } from "react-router-dom";

const Ayurveda = () => {
  return (
    <div>
      <header className="page">
        <div className="page_main container-fluid">
          <div className="container">
            <h1 className="page_header">History of Ayurveda</h1>
            <p className="page_text"></p>
          </div>
        </div>
        <div className="container contact-hamburg">
          <ul className="page_breadcrumbs d-flex flex-wrap">
            <li className="page_breadcrumbs-item">
              <Link className="link" to="/">Home</Link>
            </li>
            <li className="page_breadcrumbs-item current">
              <span>Ayurveda</span>
            </li>
          </ul>
        </div>
      </header>
      <div className="container ayurveda-top">
        <p>Rishivally is dedicated to preserving the ancient wisdom of Ayurveda, a system of holistic healing that has been practiced in India for over 5,000 years. Rooted in the knowledge of the Vedas, Ayurveda emphasizes balance between mind, body, and spirit, promoting natural healing and well-being.</p><br />
        <p>Ayurveda finds its origins in the Rigveda and Atharvaveda, where sages and rishis documented various herbal remedies and therapies. It was further developed by Charaka, Sushruta, and Vagbhata, who wrote classical texts like Charaka Samhita and Sushruta Samhita, which form the foundation of Ayurvedic knowledge.</p><br />
        <p>Ayurveda is based on three doshas—Vata, Pitta, and Kapha. These energies govern physiological functions and need to be balanced for optimal health. Treatments in Ayurveda include herbal medicine, dietary recommendations, detoxification, meditation, and yoga.</p>
      </div>
      {/* <div className="container ayurveda-top">
        <h2>During different historical periods, Ayurveda evolved and integrated new influences:
        </h2>
      </div> */}

      {/* <div className="container ayurveda-divided">
        <div className="ayurveda-row row">
          <div className="col-md-4 ayurveda-left">
            <h3 className="section-heading">Era</h3>
            <div className="ayurveda-left-part ayurveda-part-1">
              <p className='text-era'>Vedic Period</p>
            </div>
            <div className="ayurveda-left-part ayurveda-part-2">
          <p className='text-era'>Classical Period</p>
            </div>
            <div className="ayurveda-left-part ayurveda-part-3">
             <p className='text-era'>Medieval Period</p>
            </div>
            <div className="ayurveda-left-part ayurveda-part-4">
           <p className='text-era'>Modern Era</p>
            </div>
          </div>

          <div className="col-md-8 ayurveda-right">
            <h3 className="section-heading">Era Significance</h3>
            <div className="ayurveda-right-row">
              <div className="ayurveda-right-part ayurveda-rpart-1 ">
                <p className='text-era'>Ayurveda originates in the Vedas, with early mentions of medicinal herbs.</p>
              </div>
            </div>
            <div className="ayurveda-right-row">
              <div className="ayurveda-right-part ayurveda-rpart-2">
               <p className='text-era'>Charaka and Sushruta systematize Ayurvedic principles and surgical techniques.</p>
              </div>
            </div>
            <div className="ayurveda-right-row">
              <div className="ayurveda-right-part ayurveda-rpart-3">
                <p className='text-era'>Ayurveda flourishes with contributions from Buddhist and Islamic scholars.</p>
              </div>
            </div>
            <div className="ayurveda-right-row">
              <div className="ayurveda-right-part ayurveda-rpart-4">
               <p className='text-era'>Renewed global interest in Ayurveda as an alternative and complementary medicine.</p>
              </div>
            </div>
          </div>
        </div>
      </div> */}
      <div className="container ayurveda-top ayurveda-legacy">
        <h2>A Legacy of Ayurvedic Knowledge</h2>
        <p className='ayurveda-p'>Rishivally follows an unbroken lineage of Ayurvedic teachings, drawing inspiration from revered Ayurvedacharyas. Our formulations reflect the wisdom passed down by Swami Purnanand Aashram Ji Maharaj, a disciple in the lineage of Swami Tota Puri Ji Maharaj, the spiritual master of Swami Ramkrishna Paramhans.</p>

        <p className='ayurveda-tra'>This tradition emphasizes all eight branches of Ayurveda, known as Ashtanga Ayurveda:</p>

        <ul className="ashtanga-list ayurveda-tra">
          <li><span className="bold-history">Kaya Chikitsa (Internal Medicine)</span> :- Focuses on treating ailments related to the body’s internal systems, including fever, diabetes, digestive disorders, and metabolic imbalances.</li>
          <li><span className="bold-history">Bala Chikitsa (Pediatrics)</span> :- Deals with the care, nutrition, and treatment of infants and children, including managing childhood diseases and boosting immunity.</li>
          <li><span className="bold-history">Graha Chikitsa (Psychiatry)</span> :- Addresses mental health issues such as anxiety, depression, insomnia, and other psychological imbalances using herbal therapies, rituals, and mantras.</li>
          <li><span className="bold-history">Urdhvaanga Chikitsa (ENT and Ophthalmology)</span> :- Specializes in disorders of the eyes, ears, nose, throat, and head — treating conditions like sinusitis, conjunctivitis, and hearing problems.</li>
          <li><span className="bold-history">Shalya Tantra (Surgery)</span> :- Involves surgical techniques, wound management, and treatment of abscesses, fractures, foreign body removal, and other structural disorders.</li>
          <li><span className="bold-history">Damstra Chikitsa (Toxicology)</span> :- Deals with poisoning caused by food, animals, insects, or environmental toxins, and offers detoxifying treatments to neutralize their effects.</li>
          <li><span className="bold-history">Jara Chikitsa (Geriatrics)</span> :- Focuses on promoting longevity and vitality in old age by addressing age-related issues like memory loss, joint pain, and degenerative diseases.</li>
          <li><span className="bold-history">Vrishya Chikitsa (Aphrodisiac Therapy)</span> :- Enhances reproductive health, vitality, and fertility, while also managing issues related to libido, sexual dysfunction, and hormonal imbalances.</li>
        </ul>

        <p className='ayurveda-tra'>Rishivally embraces this rich heritage by bringing authentic Ayurvedic solutions to modern lifestyles. Through high-quality herbal formulations, holistic therapies, and wellness practices, Rishivally continues to promote the ancient science of Ayurveda for a healthier, balanced life.</p>
      </div>
    </div>
  );
};

export default Ayurveda;