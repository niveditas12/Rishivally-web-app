import React, { useState, useEffect } from "react";
import { getStaticContent } from "../API/Api";

const TermsAndCondition = () => {
  const [termsContent, setTermsContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getStaticContent();
        
        if (response.data && response.data.terms_condition) {
          setTermsContent(response.data.terms_condition);
        }
        setLoading(false);
      } catch (err) {
        console.error("Failed to fetch terms and conditions:", err);
        setError(err.message);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <div>Loading terms and conditions...</div>;
  }

  return (
    <>
      <div className="container  py-5">
        <div dangerouslySetInnerHTML={{ __html: termsContent }} className="custom-top"/>
      </div>

    </>
  );
};

export default TermsAndCondition;