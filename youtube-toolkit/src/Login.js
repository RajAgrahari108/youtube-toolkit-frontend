import { useState } from "react";

function Login({ setUser, setShowLogin }) {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {

    // GET USERS
    const users = JSON.parse(localStorage.getItem("users")) || [];

    // FIND USER
    const validUser = users.find(
      (user) =>
        user.email === email &&
        user.password === password
    );

    if (!validUser) {
      alert("Invalid Email or Password ❌");
      return;
    }

    // LOGIN USER
    localStorage.setItem(
      "user",
      JSON.stringify(validUser)
    );

    setUser(validUser);
  };

  return (

    <div className="auth-container">

      <div className="auth-left">

        <div className="left-content">
          <h1>Welcome Back 🚀</h1>
          <p>Login to access your YouTube Toolkit</p>
        </div>

      </div>

      <div className="auth-right">

        <div className="auth-card">

          <h2>Login</h2>

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button onClick={handleLogin}>
            Login
          </button>

          <p>
            Don't have an account?
            <span onClick={() => setShowLogin(false)}>
              Signup
            </span>
          </p>

        </div>

      </div>

    </div>
  );
}

export default Login;