import { useState } from "react";
import "./App.css";

const countryStateCity = {
  India: {
    Telangana: ["Hyderabad", "Warangal"],
    Karnataka: ["Bangalore", "Mysore"]
  },
  USA: {
    California: ["LA", "SF"],
    Texas: ["Dallas", "Austin"]
  }
};

export default function App() {
  const [formData, setFormData] = useState({
    fname: "",
    lname: "",
    email: "",
    phone: "",
    age: "",
    gender: "",
    country: "",
    state: "",
    city: "",
    password: "",
    confirmPassword: "",
    terms: false
  });

  const [strength, setStrength] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const getPasswordStrength = (pwd) => {
    if (pwd.length < 6) return "Weak";
    if (/[A-Z]/.test(pwd) && /\d/.test(pwd) && /[@$!%*?&]/.test(pwd))
      return "Strong";
    return "Medium";
  };

  const isFormValid = () => {
    if (
      !formData.fname ||
      !formData.lname ||
      !formData.email ||
      !formData.phone ||
      !formData.gender ||
      !formData.password ||
      !formData.confirmPassword ||
      !formData.terms
    ) return false;

    if (formData.password !== formData.confirmPassword) return false;
    if (getPasswordStrength(formData.password) === "Weak") return false;

    return true;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
    });

    if (name === "password") {
      setStrength(getPasswordStrength(value));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!isFormValid()) {
      setError("Please fix the errors before submitting.");
      return;
    }

    setSuccess("Registration Successful! 🎉");
    setFormData({
      fname: "",
      lname: "",
      email: "",
      phone: "",
      age: "",
      gender: "",
      country: "",
      state: "",
      city: "",
      password: "",
      confirmPassword: "",
      terms: false
    });
    setStrength("");
  };

  return (
    <div className="container">
      <h2>Registration Form</h2>
      <p className="subtitle">Fill in your details below</p>

      {error && <div className="top-error">{error}</div>}
      {success && <div className="success">{success}</div>}

      <form onSubmit={handleSubmit}>

        <div className="field">
          <label>First Name *</label>
          <input name="fname" value={formData.fname} onChange={handleChange} />
        </div>

        <div className="field">
          <label>Last Name *</label>
          <input name="lname" value={formData.lname} onChange={handleChange} />
        </div>

        <div className="field">
          <label>Email *</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} />
        </div>

        <div className="field">
          <label>Phone *</label>
          <input name="phone" value={formData.phone} onChange={handleChange} />
        </div>

        <div className="field">
          <label>Age</label>
          <input type="number" name="age" value={formData.age} onChange={handleChange} />
        </div>

        {/* ✅ Gender – FULL WIDTH */}
        <div className="field full">
          <label>Gender *</label>
          <div className="gender">
            {["Male", "Female", "Other"].map(g => (
              <label key={g}>
                <input
                  type="radio"
                  name="gender"
                  value={g}
                  checked={formData.gender === g}
                  onChange={handleChange}
                />
                {g}
              </label>
            ))}
          </div>
        </div>

        {/* ✅ Location – FULL WIDTH */}
        <div className="field full">
          <label>Location</label>
          <div className="row">
            <select name="country" value={formData.country} onChange={handleChange}>
              <option value="">Country</option>
              {Object.keys(countryStateCity).map(c => (
                <option key={c}>{c}</option>
              ))}
            </select>

            <select name="state" value={formData.state} onChange={handleChange}>
              <option value="">State</option>
              {formData.country &&
                Object.keys(countryStateCity[formData.country]).map(s => (
                  <option key={s}>{s}</option>
                ))}
            </select>

            <select name="city" value={formData.city} onChange={handleChange}>
              <option value="">City</option>
              {formData.country &&
                formData.state &&
                countryStateCity[formData.country][formData.state].map(c => (
                  <option key={c}>{c}</option>
                ))}
            </select>
          </div>
        </div>

        {/* Password */}
        <div className="field">
          <label>Password *</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
          />
          <div className="strength">{strength}</div>
        </div>

        {/* Confirm Password */}
        <div className="field">
          <label>Confirm Password *</label>
          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
          />
        </div>

        {/* ✅ Terms – BELOW PASSWORDS, FULL WIDTH */}
        <div className="field full terms">
          <label>
            <input
              type="checkbox"
              name="terms"
              checked={formData.terms}
              onChange={handleChange}
            />
            I agree to the Terms & Conditions *
          </label>
        </div>

        <button type="submit" disabled={!isFormValid()}>
          Register
        </button>

      </form>
    </div>
  );
}
