import React, { useState, useEffect } from 'react';
import Team from '../../component/Team';
import Post from '../../component/Post';
import about from '../../img/Frame 1000006112.png';
import about2 from '../../img/Container-3.png';
import about3 from '../../img/Container-4.png';
import about4 from '../../img/Container.png';
import about5 from '../../img/Container-2.png';
import Experience from '../../component/Experience';
import Vision from '../../component/Vision';
import { useNavigate } from 'react-router-dom';
import Certificate from '../../component/Certificate';
import Award from '../../component/Awards';
import { getHomePageData } from '../../API/Api';

const About = () => {
  const navigate = useNavigate();
  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);
  const [count3, setCount3] = useState(0);
  const [count4, setCount4] = useState(0);
  const [contactData, setContactData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContactPageData = async () => {
      try {
        const data = await getHomePageData('about_page');
        setContactData(data.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching contact page data:", error);
        setLoading(false);
      }
    };

    fetchContactPageData();
  }, []);

  const jsonData = contactData?.json;

  const animateCounter = (value, setValue) => {
    let start = 0;
    const end = value;
    const duration = 2000;
    const increment = Math.ceil(end / (duration / 50));

    const interval = setInterval(() => {
      start += increment;
      if (start >= end) {
        clearInterval(interval);
        setValue(end);
      } else {
        setValue(start);
      }
    }, 50);
  };

  const baseImageUrl = "https://web.rishivallyherbals.com/uploads/page/";


  useEffect(() => {
    animateCounter(180, setCount1);
    animateCounter(3, setCount2);
    animateCounter(100, setCount3);
    animateCounter(11, setCount4);
  }, []);

  if (loading) {
    return <div></div>;
  }

  if (!jsonData) {
    return <div></div>;
  }

  return (
    <>
      <header className="page">
        <div className="page_main container-fluid">
          <div className="container">
            <h1 className="page_header">{jsonData.top_banner.title}</h1>
          </div>
        </div>
      </header>

      <section className="about section--nopb">
        <div className="container">
          <div className="about_main d-lg-flex justify-content-between">
            <div className="about_main-content col-lg-6 col-xl-6 about_main_text">
              <h2 className="about_main-content_header about-why ">
                {jsonData.about_section.title}
              </h2>
              <h3 className="about_main-content_header">
                {jsonData.about_section.sub_title}
              </h3>
              <p className="about_main-content_text">
                {jsonData.about_section.description}
              </p>

              <div>
                <a
                  className="hero_content-btn btn hero_content_mobile"
                  href="/shop"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/shop');
                  }}
                >
                  {jsonData.link.link_name}
                </a>
              </div>
            </div>

            <div className="about_main-media col-lg-6 col-xl-6">
              <img
                src={jsonData.about_section.image ?
                  `${baseImageUrl}${jsonData.about_section.image}` :
                  about}
                alt="About Image"
                className="img-fluid"
                loading="lazy"
              />
            </div>
          </div>
          <Vision
            image={jsonData.vision_section.image}
            title={jsonData.vision_section.title}
            description={jsonData.vision_section.description}
          />
        </div>
      </section>

      <section className="sale section--nopb">
        <div className="container">
          <div className="sale_grid d-grid">
            <div className="sale_header">
              <h2 className="sale_header-title why-header">
                <span>Why</span>
                <span>Choose</span>
                <span>RishiVally?</span>
              </h2>
            </div>

            <div className="sale_grid-item sale_grid-item--pm">
              <div className="sale_grid-item_bg">
                <img
                  src={jsonData.why_choose_us_section.sections[0].image ?
                    `${baseImageUrl}${jsonData.why_choose_us_section.sections[0].image}` :
                    about2}
                  alt={jsonData.why_choose_us_section.sections[0].title}
                  className="img-fluid"
                  loading="lazy"
                />
              </div>
              <div className="sale_grid-item_content d-flex flex-column justify-content-end" style={{ textAlign: "center" }}>
                <h3 className="sale_grid-item_title">
                  {jsonData.why_choose_us_section.sections[0].title}
                </h3>
                <div className="wrapper d-flex flex-column">
                  <span className="text">
                    {jsonData.why_choose_us_section.sections[0].description}
                  </span>
                </div>
              </div>
            </div>

            <div className="sale_grid-item sale_grid-item--am" style={{ textAlign: "center" }}>
              <div className="sale_grid-item_bg">
                <img
                  src={jsonData.why_choose_us_section.sections[1].image ?
                    `${baseImageUrl}${jsonData.why_choose_us_section.sections[1].image}` :
                    about3}
                  alt={jsonData.why_choose_us_section.sections[1].title}
                  className="img-fluid"
                  loading="lazy"
                />
              </div>
              <div className="sale_grid-item_content d-flex flex-column justify-content-end">
                <h3 className="sale_grid-item_title">
                  {jsonData.why_choose_us_section.sections[1].title}
                </h3>
                <div className="wrapper d-flex flex-column">
                  <span className="text">
                    {jsonData.why_choose_us_section.sections[1].description}
                  </span>
                </div>
              </div>
            </div>

            <div className="sale_grid-item sale_grid-item--medical" style={{ textAlign: "center" }}>
              <div className="sale_grid-item_bg">
                <img
                  src={jsonData.why_choose_us_section.sections[2].image ?
                    `${baseImageUrl}${jsonData.why_choose_us_section.sections[2].image}` :
                    about4}
                  alt={jsonData.why_choose_us_section.sections[2].title}
                  className="img-fluid"
                  loading="lazy"
                />
              </div>
              <div className="sale_grid-item_content d-flex flex-column justify-content-end">
                <h3 className="sale_grid-item_title">
                  {jsonData.why_choose_us_section.sections[2].title}
                </h3>
                <div className="wrapper d-flex flex-column">
                  <span className="text">
                    {jsonData.why_choose_us_section.sections[2].description}
                  </span>
                </div>
              </div>
            </div>

            <div className="sale_grid-item sale_grid-item--weekly" style={{ textAlign: "center" }}>
              <div className="sale_grid-item_bg">
                <img
                  src={jsonData.why_choose_us_section.sections[3].image ?
                    `${baseImageUrl}${jsonData.why_choose_us_section.sections[3].image}` :
                    about5}
                  alt={jsonData.why_choose_us_section.sections[3].title || "RishiVally feature"}
                  className="img-fluid"
                  loading="lazy"
                />
              </div>
              <div className="sale_grid-item_content d-flex flex-column justify-content-end">
                <h3 className="sale_grid-item_title">
                  {jsonData.why_choose_us_section.sections[3].title}
                </h3>
                <div className="wrapper d-flex flex-column">
                  <span className="text">
                    {jsonData.why_choose_us_section.sections[3].description}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container section">
        <div className="sale_content">
          <ul className="sale_list">
            {Object.values(jsonData.Content_section.sections).map((section, index) => (
              <li key={index}>
                <strong>{section.description.split('–')[0].trim()}</strong>
                {section.description.includes('–') && ' – '}
                {section.description.split('–').slice(1).join('–').trim()}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <Team />
      <div className="promise-header-container">
        {Object.values(jsonData.our_promise_section.sections).map((section, index) => (
          <div className="promise-text-container" key={index}>
            <h1 className="header-title">{section.title}</h1>
            <p className={
              index === 0
                ? "header-RISHILIVCURE Tablets"
                : "header-description certification-description"
            }>
              {section.description}
            </p>
          </div>
        ))}
      </div>
      <Award />
      <Certificate />
      <Experience />
    </>
  );
};

export default About;