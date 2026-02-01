import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="app-wrapper">
      <div className="mobile-container">
        <h1>Signin to your PopX account</h1>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

        <label>Email Address</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} />

        <label>Password</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />

        <button
          className={`btn ${email && password ? "primary" : "disabled"}`}
          disabled={!email || !password}
          onClick={() => navigate("/account")}
        >
          Login
        </button>
      </div>
    </div>
  );
};

export default Login;
