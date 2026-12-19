import React, { useState, useEffect } from "react";
import { getStaticContent } from "../API/Api";

const RefundPolicy = () => {
  const [refundContent, setRefundContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getStaticContent();
      
        if (response.data && response.data.refund_policy) {
          setRefundContent(response.data.refund_policy);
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
    <div className="container py-5">
      <div dangerouslySetInnerHTML={{ __html: refundContent }} />
    </div>
  );
};

export default RefundPolicy;