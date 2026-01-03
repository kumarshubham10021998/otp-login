import { useState } from "react";

export default function MobileLogin({ onNext }) {
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const sendOtp = async () => {
    if (phone.length !== 10) {
      setError("Enter valid 10 digit mobile number");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        "https://staging.fastor.ai/v1/pwa/user/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: new URLSearchParams({
            phone: phone,
            dial_code: "91",
          }),
        }
      );

      const result = await response.json();

      if (result.status === "Success") {
        onNext(phone); // ✅ PASS PHONE HERE
      } else {
        setError("Failed to send OTP");
      }
    } catch {
      setError("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h2 className="title">Enter Your Mobile Number</h2>

      <input
        type="tel"
        placeholder="Enter your mobile number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        maxLength={10}
      />

      {error && <p style={{ color: "red" }}>{error}</p>}

      <button onClick={sendOtp} disabled={loading}>
        {loading ? "Sending..." : "Send Code"}
      </button>
    </div>
  );
}
