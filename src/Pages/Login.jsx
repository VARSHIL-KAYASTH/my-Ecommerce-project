import { useState } from "react";

function Login() {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [showOtp, setShowOtp] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleOTP = () => {
    if (phone.length !== 10) {
      alert("Enter valid 10 digit mobile number");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setShowOtp(true);
      alert("OTP Sent Successfully");
    }, 1500);
  };

  const verifyOTP = () => {
    if (!otp) {
      alert("Enter OTP");
      return;
    }

    alert("Login Successful");
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>Login with OTP</h1>

        <p>Enter your login details</p>

        {!showOtp ? (
          <>
            <div className="phone-input">
              <span>🇮🇳 +91</span>

              <input
                type="tel"
                placeholder="Phone Number"
                value={phone}
                maxLength="10"
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            <button className="otp-btn" onClick={handleOTP}>
              {loading ? "Sending..." : "Request OTP →"}
            </button>
          </>
        ) : (
          <>
            <div className="phone-input">
              <input
                type="text"
                placeholder="Enter OTP"
                value={otp}
                maxLength="6"
                onChange={(e) => setOtp(e.target.value)}
              />
            </div>

            <button className="otp-btn" onClick={verifyOTP}>
              Verify OTP
            </button>

            <button className="resend-btn" onClick={handleOTP}>
              Resend OTP
            </button>
          </>
        )}

        <div className="divider">
          <span>Or Login Using</span>
        </div>

        <div className="social-login">
          <button>📱 WhatsApp</button>

          <button>✉️ Email</button>
        </div>

        <div className="register-link">
          Don't have an account?
          <a href="/register"> Register</a>
        </div>

        <div className="terms">
          <p>
            By continuing, you agree to our Privacy Policy & Terms of Service.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
