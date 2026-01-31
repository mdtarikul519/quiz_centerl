import "./App.css";

function Register({ onBack }) {
  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Register</h2>

        <input type="text" placeholder="Full Name" />
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Password" />
        <input type="password" placeholder="Confirm Password" />

        <button>Register</button>

        <p className="register-text">
          Already have an account?{" "}
          <span onClick={onBack}>Login</span>
        </p>
      </div>
    </div>
  );
}

export default Register;
