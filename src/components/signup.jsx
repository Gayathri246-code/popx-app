import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "yes",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="app-wrapper">
      <div className="mobile-container">
        <h1>Create your PopX account</h1>

        <label>Full Name*</label>
        <input name="name" value={form.name} onChange={handleChange} />

        <label>Phone number*</label>
        <input name="phone" value={form.phone} onChange={handleChange} />

        <label>Email address*</label>
        <input name="email" value={form.email} onChange={handleChange} />

        <label>Password*</label>
        <input type="password" name="password" value={form.password} onChange={handleChange} />

        <label>Company name</label>
        <input name="company" value={form.company} onChange={handleChange} />

        <p>Are you an Agency?*</p>
        <div style={{ display: "flex", gap: "20px", marginBottom: "20px" }}>
          <label>
            <input type="radio" name="agency" value="yes" checked={form.agency === "yes"} onChange={handleChange} /> Yes
          </label>
          <label>
            <input type="radio" name="agency" value="no" checked={form.agency === "no"} onChange={handleChange} /> No
          </label>
        </div>

        <button className="btn primary" onClick={() => navigate("/account")}>
          Create Account
        </button>
      </div>
    </div>
  );
};

export default Signup;
