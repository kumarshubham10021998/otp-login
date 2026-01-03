import { useState, useRef } from "react";

export default function OtpVerify({ onNext, phone }) {
  // 🔹 STATES
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const inputsRef = useRef([]);

  // 🔹 HANDLE OTP INPUT
  const handleChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputsRef.current[index + 1].focus();
    }
  };

  // 🔹 VERIFY OTP (API)
  const verifyOtp = async () => {
    const enteredOtp = otp.join("");

    // ❌ SAFETY CHECKS
    if (!phone) {
      setError("Mobile number missing. Please go back and try again.");
      return;
    }

    if (enteredOtp.length !== 6) {
      setError("Please enter 6 digit OTP");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        "https://staging.fastor.ai/v1/pwa/user/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: new URLSearchParams({
            phone: phone,
            otp: enteredOtp,
            dial_code: "91",
          }),
        }
      );

      const result = await response.json();

      // ❌ INVALID OTP
      if (!response.ok || result.status !== "Success") {
        setError("Invalid OTP or mobile number");
        return;
      }

      // ✅ SUCCESS
      onNext();

    } catch (err) {
      setError("Server error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // 🔹 UI
  return (
    <div className="container">
      <h2 className="title">OTP Verification</h2>
      <p className="subtext">
        Enter the 6 digit verification code sent to your number
      </p>

      <div className="otp-box">
        {otp.map((digit, index) => (
          <input
            key={index}
            ref={(el) => (inputsRef.current[index] = el)}
            value={digit}
            maxLength="1"
            onChange={(e) => handleChange(e.target.value, index)}
          />
        ))}
      </div>

      {/* 🔴 ERROR MESSAGE */}
      {error && (
        <p style={{ color: "red", marginTop: 12, fontSize: 14 }}>
          {error}
        </p>
      )}

      <button onClick={verifyOtp} disabled={loading}>
        {loading ? "Verifying..." : "Verify"}
      </button>
    </div>
  );
}
