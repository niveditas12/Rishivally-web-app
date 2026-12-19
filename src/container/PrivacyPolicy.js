import React, { useState, useEffect } from "react";
import { getStaticContent } from "../API/Api";

const PrivacyPolicy = () => {
  const [privacyContent, setPrivacyContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getStaticContent();
        if (response.data && response.data.privacy_policy) {
          setPrivacyContent(response.data.privacy_policy);
        }
        setLoading(false);
      } catch (err) {
        console.error("Failed to fetch privacy policy:", err);
        setError(err.message);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <div>Loading privacy policy...</div>;
  }


  return (
    <>
    <div className="container py-5 ">
      <div dangerouslySetInnerHTML={{ __html: privacyContent }}  className="custom-top"/>
    </div>

    </>
  );
};

export default PrivacyPolicy;