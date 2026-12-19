
import React, { useState, useEffect } from "react";
import welcomeVideo from "../../src/img/updatedvideo.mp4";
import mobileWelcomeVideo from "../../src/img/mobilefinalvideo.mp4";

const Loader = ({ loading = true, cssOverride = {}, onFinish }) => {
  const [videoEnded, setVideoEnded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const videoRef = React.useRef(null);

  useEffect(() => {
    const checkIfMobile = () => {
      const mobileWidthThreshold = 768; 
      setIsMobile(window.innerWidth <= mobileWidthThreshold);
    };

    checkIfMobile();
    window.addEventListener("resize", checkIfMobile);
    return () => window.removeEventListener("resize", checkIfMobile);
  }, []);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(error => {
        console.error("Video play failed:", error);
        setTimeout(() => {
          setVideoEnded(true);
          onFinish();
        }, 30000);
      });
    }
  }, []);

  useEffect(() => {
    if (videoEnded) {
      onFinish();
    }
  }, [videoEnded, onFinish]);

  if (!loading) {
    return null;
  }

  const selectedVideo = isMobile ? mobileWelcomeVideo : welcomeVideo;

  return (
    <div className="fixed inset-0 z-50 flex justify-center items-center bg-white" style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      width: '100vw',
      height: '100vh',
      overflow: 'hidden',
      zIndex: 9999
    }}>
      <video
        ref={videoRef}
        src={selectedVideo}
        autoPlay
        muted
        playsInline
        onEnded={() => setVideoEnded(true)}
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          minWidth: '100%',
          minHeight: '100%',
          width: 'auto',
          height: 'auto',
          ...cssOverride
        }}
        className="loading-video"
      />
    </div>
  );
};

export default Loader;
