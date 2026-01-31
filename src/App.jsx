import { useState } from "react";
import "./App.css";
import Register from "./Register";

function App() {
  const [showRegister, setShowRegister] = useState(false);

  return (
    <>
      {showRegister ? (
        <Register onBack={() => setShowRegister(false)} />
      ) : (
        <div className="login-container">
          <div className="login-box">
            <h2>Login</h2>

            <input type="text" placeholder="Username" />
            <input type="password" placeholder="Password" />

            <button>Login</button>

            <p className="register-text">
              Don’t have an account?{" "}
              <span onClick={() => setShowRegister(true)}>Register</span>
            </p>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
