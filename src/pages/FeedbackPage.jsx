import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import { useLocation, useNavigate } from "react-router-dom";

function FeedbackPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const {
    totalScore = 0,
    percent = 0,
    loveClass = "Not Available",
    status = "Not Available",
    comment = "Not Available",
  } = location.state || {};

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    feedback: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({
      full_name: formData.name,
      user_email: formData.email,
      feedback: formData.feedback,
      total_score: totalScore,
      percentage: percent,
      love_class: loveClass,
      status: status,
      comment: comment,
    });

    setLoading(true);

    emailjs
      .send(
        "service_i0fs68p",
        "template_qlw88mk",
        {
          from_name: formData.name,
        from_email: formData.email,
        message: formData.feedback,

        total_score: totalScore,
        percentage: percent,
        love_class: loveClass,
        status: status,
        comment: comment,

        current_date: new Date().toLocaleDateString(),
        current_year: new Date().getFullYear(),
        time: new Date().toLocaleString(),
        },

        "6N5MC9x7KFDEjXmkW"
      )
      .then(() => {
        setSubmitted(true);
        setLoading(false);

        setFormData({
          name: "",
          email: "",
          feedback: "",
        });
      })
      .catch((error) => {
        console.error("Email Error:", error);
        setLoading(false);
        alert("Failed to send email");
      });
  };

  return (
    <>
      <style>{`
        *{
          margin:0;
          padding:0;
          box-sizing:border-box;
        }

        .feedback-page{
          min-height:100vh;
          display:flex;
          justify-content:center;
          align-items:center;
          padding:20px;

          background:
            radial-gradient(circle at top left,
              rgba(120,119,198,0.35),
              transparent 30%),
            radial-gradient(circle at bottom right,
              rgba(255,119,198,0.25),
              transparent 35%),
            linear-gradient(
              135deg,
              #0f172a 0%,
              #1e1b4b 35%,
              #312e81 70%,
              #4f46e5 100%
            );
        }

        .feedback-card{
          width:100%;
          max-width:650px;

          background:rgba(255,255,255,0.95);
          backdrop-filter:blur(20px);

          border-radius:30px;
          padding:40px;

          box-shadow:
            0 20px 50px rgba(0,0,0,.25);
        }

        .title{
          text-align:center;
          font-size:32px;
          font-weight:800;
          color:#1e293b;
          margin-bottom:10px;
        }

        .subtitle{
          text-align:center;
          color:#64748b;
          margin-bottom:25px;
        }

        .score-box{
          background:#f8fafc;
          border:1px solid #e2e8f0;
          border-radius:16px;
          padding:20px;
          margin-bottom:25px;
        }

        .score-row{
          display:flex;
          justify-content:space-between;
          margin-bottom:10px;
          color:#334155;
        }

        .label{
          display:block;
          margin-bottom:8px;
          font-weight:600;
          color:#334155;
        }

        .form-group{
          margin-bottom:18px;
        }

        .input,
        .textarea{
          width:100%;
          padding:14px;
          border:2px solid #e2e8f0;
          border-radius:12px;
          outline:none;
          font-size:15px;
          transition:.3s;
        }

        .input:focus,
        .textarea:focus{
          border-color:#6366f1;
          box-shadow:0 0 0 4px rgba(99,102,241,.15);
        }

        .textarea{
          resize:none;
        }

        .submit-btn{
          width:100%;
          border:none;
          cursor:pointer;

          padding:15px;
          border-radius:14px;

          background:linear-gradient(
            135deg,
            #06b6d4,
            #3b82f6,
            #6366f1
          );

          color:white;
          font-size:16px;
          font-weight:700;
        }

        .submit-btn:disabled{
          opacity:.6;
          cursor:not-allowed;
        }

        .success-box{
          text-align:center;
        }

        .success-icon{
          font-size:70px;
          margin-bottom:15px;
        }

        .success-title{
          font-size:32px;
          color:#16a34a;
          font-weight:800;
          margin-bottom:10px;
        }

        .success-text{
          color:#64748b;
          margin-bottom:20px;
        }

        .again-btn{
          border:none;
          padding:14px 30px;
          border-radius:12px;
          cursor:pointer;

          background:linear-gradient(
            135deg,
            #22c55e,
            #16a34a
          );

          color:white;
          font-weight:700;
        }
      `}</style>

      <div className="feedback-page">
        <div className="feedback-card">
          {submitted ? (
            <div className="success-box">

              <div className="success-title">
                Thank You!
              </div>

              <div className="success-text">
                Your feedback has been submitted and your
                compatibility report has been emailed successfully.
              </div>

              <button
                className="again-btn"
                onClick={() => navigate("/")}
              >
                Back to home
              </button>
            </div>
          ) : (
            <>
              <h1 className="title">
                Dating Compatibility Report
              </h1>

              <p className="subtitle">
                Enter your details to receive your result.
              </p>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="label">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    className="input"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="label">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    className="input"
                    placeholder="example@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="label">
                    Feedback
                  </label>

                  <textarea
                    rows="5"
                    name="feedback"
                    className="textarea"
                    placeholder="Share your thoughts..."
                    value={formData.feedback}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="submit-btn"
                  disabled={loading}
                >
                  {loading
                    ? "Sending Result..."
                    : "Send Result To Email"}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </>
  );
}

export default FeedbackPage;