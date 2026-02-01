import { useNavigate } from "react-router-dom";

const Welcome = () => {
  const navigate = useNavigate();

  return (
    <div className="app-wrapper">
      <div className="mobile-container" style={{ justifyContent: "flex-end", display: "flex", flexDirection: "column" }}>
        <h1>Welcome to PopX</h1>
        <p>
          Lorem ipsum dolor sit amet,
          <br />
          consectetur adipiscing elit,
        </p>

        <button className="btn primary" onClick={() => navigate("/signup")}>
          Create Account
        </button>

        <button className="btn secondary" onClick={() => navigate("/login")}>
          Already Registered? Login
        </button>
      </div>
    </div>
  );
};

export default Welcome;
