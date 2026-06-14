import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const questions = [
    "Do you believe people should get another chance if they mess up?",
    "Do you talk to friends when something is bothering you?",
    "Do you try to fix problems by yourself or ask others for help?",
    "Is it okay to keep secrets from someone you’re close to?",
    "Have you ever played games where you bet money or things?",
    "Do you like playing music, like guitar or piano?",
    "Do you like going to new places on trips?",
    "Do you like the beach or the mountains more?",
    "Do you like going on long car rides?",
    "Do you enjoy having serious talks with others?",
    "Is it easy for you to tell people how you feel?",
    "Do you like having people over for dinner or parties?",
    "Do you like being by yourself more than being with a lot of people?",
    "Do you make choices more with your heart than your head?",
    "Is it easy for you to talk to new people?",
    "Do you get upset or nervous easily?",
    "Do you like to draw, make music, or be creative?",
    "Do you like making plans and sticking to them?",
    "Do you try to stay away from fights?",
    "Do you like doing things that are a little risky or scary?",
    "Is it hard for you to forgive someone who hurt you?",
    "Do you think about the past a lot?",
    "Do you like your things to be neat and in order?",
    "Do you do okay when things change suddenly?",
    "Do you put other people first, even before yourself?",
    "Do you feel happy after being with lots of people?",
    "Do you worry about what others think of you?",
    "In relationships, do you use your brain more than your feelings?",
    "Do you like deep, meaningful talks more than small chit-chat?",
    "Can you tell your partner how you feel easily?",
    "Do you keep quiet when something bothers you instead of speaking up?",
    "Do you like being the one who makes decisions?",
    "Is having your own space important in a relationship?",
    "Do you like staying home on weekends more than going out?",
    "Do you think your job is more important than love?",
    "Would you date someone who lives very differently from you?",
    "Is it important to like the same hobbies as your partner?",
    "Can you stay calm during an argument?",
    "Is it better to agree than to prove you’re right?",
    "Is it okay to go to sleep still mad after a fight?",
    "Are you the one who usually says sorry first?",
    "Would you stop dating someone if they believed different things than you?",
    "Do you want a deep and serious relationship more than just fun?",
    "Is it okay if your partner makes a lot more money than you?",
    "Do you like saving money more than spending it?",
    "Would you move to a new place to help your partner’s job?",
    "Do you like solving problems right away?",
    "Do you think being kind and understanding is as important as being smart?",
    "Do you like big celebrations for birthdays, anniversaries, or other special days?",
];

const scale = [
    { label: "Agree", points: 10, size: 42 },
    { label: "", points: 9, size: 38 },
    { label: "", points: 8, size: 34 },
    { label: "", points: 5, size: 38 },
    { label: "Disagree", points: 4, size: 42 },
];

const getDatingComment = (percent) => {
    if (percent >= 90)
        return {
            cls: "Ultimate Love ❤️",
            comment: "Excellent compatibility score.",
            status: "Pass"
        };

    if (percent >= 70)
        return {
            cls: "Loving Soul 💕",
            comment: "Very good compatibility.",
            status: "Pass"
        };

    if (percent >= 50)
        return {
            cls: "Balanced Lover 😊",
            comment: "Good compatibility.",
            status: "Pass"
        };

    return {
        cls: "Needs Improvement 💔",
        comment: "Work on emotional connection.",
        status: "Fail"
    };
};

function HomePage() {
    const navigate = useNavigate();
    const [answers, setAnswers] = useState({});
    const [submitted, setSubmitted] = useState(false);
    const [isSticky, setIsSticky] = useState(false);

    const progressRef = useRef(null);
    const [progressTop, setProgressTop] = useState(0);

    useEffect(() => {
        if (progressRef.current) {
            setProgressTop(progressRef.current.offsetTop);
        }
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            setIsSticky(window.scrollY >= progressTop);
        };

        window.addEventListener("scroll", handleScroll);

        return () =>
            window.removeEventListener("scroll", handleScroll);
    }, [progressTop]);

    const handleSelect = (index, points) => {
        setAnswers((prev) => ({
            ...prev,
            [index]: points,
        }));
    };

    const progress = Math.round(
        (Object.keys(answers).length / questions.length) * 100
    );

    const handleSubmit = () => {
  const totalScore = Object.values(answers).reduce(
    (a, b) => a + b,
    0
  );

  const percent = Math.round(
    (totalScore / (questions.length * 10)) * 100
  );

  const result = getDatingComment(percent);

  navigate("/feedback", {
    state: {
      totalScore,
      percent,
      loveClass: result.cls,
      status: result.status,
      comment: result.comment,
    },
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

body{
  font-family:'Poppins',sans-serif;
  min-height:100vh;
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
  background-attachment:fixed;
}

.container{
  max-width:1100px;
  margin:auto;
  padding:30px 20px;
}

.title{
  text-align:center;
  color:white;
  font-size:3rem;
  font-weight:800;
  margin-bottom:30px;
  letter-spacing:1px;
  text-shadow:
    0 0 20px rgba(255,255,255,.2),
    0 0 40px rgba(99,102,241,.4);
}

.progress-wrapper{
  position:sticky;
  top:0;
  z-index:999;
  padding:15px;
  margin-bottom:25px;

  background:rgba(255,255,255,.12);
  backdrop-filter:blur(20px);
  border:1px solid rgba(255,255,255,.15);
  border-radius:20px;
}

.progress{
  width:100%;
  height:28px;
  background:rgba(255,255,255,.15);
  border-radius:50px;
  overflow:hidden;
}

.progress-fill{
  height:100%;
  background:linear-gradient(
    90deg,
    #06b6d4,
    #3b82f6,
    #6366f1
  );
  color:white;
  font-weight:700;
  text-align:center;
  line-height:28px;
  transition:all .4s ease;
}

.card{
  background:rgba(255,255,255,.95);
  backdrop-filter:blur(20px);

  padding:25px;
  border-radius:24px;
  margin-bottom:20px;

  box-shadow:
    0 10px 30px rgba(0,0,0,.15);

  transition:.3s ease;
}

.card:hover{
  transform:translateY(-4px);
}

.question{
  font-size:18px;
  font-weight:600;
  color:#1e293b;
  margin-bottom:18px;
  line-height:1.5;
}

.options{
  display:flex;
  justify-content:center;
  gap:12px;
  flex-wrap:wrap;
}

.circle{
  display:flex;
  justify-content:center;
  align-items:center;

  border-radius:50%;
  cursor:pointer;

  background:#e2e8f0;
  color:#334155;

  transition:.25s ease;
  font-size:11px;
  font-weight:700;
}

.circle:hover{
  transform:scale(1.15);
}

.circle.active{
  background:linear-gradient(
    135deg,
    #3b82f6,
    #6366f1
  );
  color:white;

  box-shadow:
    0 0 20px rgba(99,102,241,.45);
}

.submit-section{
  text-align:center;
  margin-top:35px;
}

.submit-btn{
  border:none;
  outline:none;

  background:linear-gradient(
    135deg,
    #06b6d4,
    #3b82f6
  );

  color:white;
  padding:16px 45px;

  border-radius:50px;
  font-size:18px;
  font-weight:700;

  cursor:pointer;
  transition:.3s ease;
}

.submit-btn:hover{
  transform:translateY(-3px);
  box-shadow:
    0 10px 25px rgba(59,130,246,.4);
}

.submit-btn:disabled{
  opacity:.5;
  cursor:not-allowed;
}

.success{
  background:rgba(255,255,255,.95);
  padding:50px;
  border-radius:25px;
  text-align:center;

  box-shadow:
    0 10px 30px rgba(0,0,0,.15);
}

.success h2{
  color:#16a34a;
  margin-bottom:15px;
}

.success p{
  color:#475569;
  font-size:16px;
}

.next-btn{
  display:inline-block;
  margin-top:20px;

  background:linear-gradient(
    135deg,
    #22c55e,
    #16a34a
  );

  color:white;
  text-decoration:none;

  padding:14px 35px;
  border-radius:40px;
  font-weight:700;
}

.next-btn:hover{
  opacity:.95;
}

@media(max-width:768px){

  .title{
    font-size:2rem;
  }

  .question{
    font-size:15px;
  }

  .card{
    padding:18px;
  }

  .options{
    gap:8px;
  }

  .submit-btn{
    width:100%;
  }
}
      `}</style>

            <div className="container">
                <h1 className="title">
                    Dating Compatibility Test
                </h1>

                {!submitted ? (
                    <>
                        <div
                            ref={progressRef}
                            className="progress-wrapper"
                        >
                            <div className="progress">
                                <div
                                    className="progress-fill"
                                    style={{ width: `${progress}%` }}
                                >
                                    {progress}%
                                </div>
                            </div>
                        </div>

                        <div style={{ marginTop: "80px" }}>
                            {questions.map((q, qi) => (
                                <div key={qi} className="card">
                                    <div className="question">
                                        {qi + 1}. {q}
                                    </div>

                                    <div className="options">
                                        {scale.map((s, si) => (
                                            <div
                                                key={si}
                                                className={`circle ${answers[qi] === s.points
                                                    ? "active"
                                                    : ""
                                                    }`}
                                                style={{
                                                    width: s.size,
                                                    height: s.size,
                                                }}
                                                onClick={() =>
                                                    handleSelect(qi, s.points)
                                                }
                                            >
                                                {s.label}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}

                            <div className="submit-section">
                                <button
                                    className="submit-btn"
                                    disabled={
                                        Object.keys(answers).length !== questions.length
                                    }
                                    onClick={handleSubmit}
                                >
                                    Submit
                                </button>
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="success">
                        <h2>Test Submitted Successfully!</h2>
                        <p>
                            Your compatibility report has been
                            processed.
                        </p>

                        <Link to="/terms" className="next-btn">
                            Next →
                        </Link>
                    </div>
                )}
            </div>
        </>
    );
}

export default HomePage;