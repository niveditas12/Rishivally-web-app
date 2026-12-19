import React, { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import { getHomePageData } from "../API/Api";

const Experience = () => {
  const [pageData, setPageData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPageData = async () => {
      try {
        const data = await getHomePageData('about_page');
        setPageData(data.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching page data:", error);
        setLoading(false);
      }
    };

    fetchPageData();
  }, []);

  const handleExploreClick = (e) => {
    e.preventDefault();
    navigate('/shop');
  };

  if (loading) {
    return <div></div>;
  }

  const experienceData = pageData.json.last_section_experience_the_difference;
  const linkData = pageData.json.link;

  return (
    <div className="experience-header-container">
      <div className="text-container container">
        <h1 className="header-title about-main-experience">
          {experienceData.title}
        </h1>
        <p className="header-description about-main-experience">
          {experienceData.description}
        </p>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '70px' }}>
        <a
          className="hero_content-btn btn hero_content_mobile"
          href={linkData.link}
          onClick={handleExploreClick}
          style={{ display: 'inline-block', padding: '10px 20px' }}
        >
          {linkData.link_name}
        </a>
      </div>
    </div>
  );
};

export default Experience;