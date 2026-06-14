import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import image1 from "../assets/image1.jpg";
import image2 from "../assets/image2.jpg";
import image3 from "../assets/image3.jpg";

const images = [image1, image2, image3];

function LandingPage() {
  const [currentImage, setCurrentImage] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleStart = () => {
    navigate("/home");
  };

  return (
    <>
      <style>{`
        *{
          margin:0;
          padding:0;
          box-sizing:border-box;
          font-family:'Poppins',sans-serif;
        }

        .landing-page{
          width:100%;
          height:100vh;
          position:relative;
          overflow:hidden;
        }

        .slider-image{
          width:100%;
          height:100vh;
          object-fit:cover;
          position:absolute;
          top:0;
          left:0;
          transition:all 0.8s ease-in-out;
        }

        .overlay{
          position:absolute;
          top:0;
          left:0;
          width:100%;
          height:100%;
          background:linear-gradient(
            rgba(0,0,0,0.45),
            rgba(0,0,0,0.55)
          );
          display:flex;
          justify-content:center;
          align-items:center;
          flex-direction:column;
          text-align:center;
          padding:20px;
        }

        .title{
          color:white;
          max-width:800px;
        }

        .title h1{
          font-size:4rem;
          margin-bottom:20px;
          text-shadow:0 4px 15px rgba(0,0,0,0.5);
        }

        .title p{
          font-size:1.4rem;
          margin-bottom:35px;
          line-height:1.6;
        }

        .start-btn{
          padding:16px 50px;
          border:none;
          border-radius:50px;
          background:linear-gradient(
            135deg,
            #ff4d6d,
            #ff758f
          );
          color:white;
          font-size:20px;
          font-weight:700;
          cursor:pointer;
          transition:0.3s;
          box-shadow:0 10px 25px rgba(255,77,109,.4);
        }

        .start-btn:hover{
          transform:translateY(-4px) scale(1.05);
          box-shadow:0 15px 30px rgba(255,77,109,.6);
        }

        .slider-dots{
          position:absolute;
          bottom:30px;
          left:50%;
          transform:translateX(-50%);
          display:flex;
          gap:10px;
        }

        .dot{
          width:12px;
          height:12px;
          border-radius:50%;
          background:rgba(255,255,255,.5);
        }

        .dot.active{
          background:white;
          transform:scale(1.2);
        }

        @media(max-width:768px){

          .title h1{
            font-size:2.3rem;
          }

          .title p{
            font-size:1rem;
          }

          .start-btn{
            width:90%;
            max-width:280px;
            font-size:18px;
          }
        }
      `}</style>

      <div className="landing-page">
        <img
          src={images[currentImage]}
          alt="Dating Compatibility Test"
          className="slider-image"
        />

        <div className="overlay">
          <div className="title">
            <h1>Dating Compatibility Test</h1>

            <p>
              Discover your personality, relationship style,
              and compatibility score through our smart
              questionnaire.
            </p>

            <button
              className="start-btn"
              onClick={handleStart}
            >
              Start Test 
            </button>
          </div>

          <div className="slider-dots">
            {images.map((_, index) => (
              <div
                key={index}
                className={`dot ${
                  currentImage === index ? "active" : ""
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default LandingPage;