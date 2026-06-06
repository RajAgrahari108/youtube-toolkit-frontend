import { useState } from "react";

function Signup({ setShowLogin }) {

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = () => {

    if (!username || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    // GET OLD USERS
    const oldUsers = JSON.parse(localStorage.getItem("users")) || [];

    // CHECK DUPLICATE USERNAME
    const usernameExists = oldUsers.find(
      (user) => user.username === username
    );

    if (usernameExists) {
      alert("Username already used");
      return;
    }

    // CHECK DUPLICATE EMAIL
    const emailExists = oldUsers.find(
      (user) => user.email === email
    );

    if (emailExists) {
      alert("Email already used");
      return;
    }

    // NEW USER
    const newUser = {
      username,
      email,
      password,
    };

    // SAVE USERS
    oldUsers.push(newUser);

    localStorage.setItem(
      "users",
      JSON.stringify(oldUsers)
    );

    alert("Signup Successful ✅");

    // DIRECT LOGIN PAGE
    setShowLogin(true);
  };

  return (

    <div className="auth-container">

      <div className="auth-left">

        <div className="left-content">
          <h1>Create Account ✨</h1>
          <p>Join the Creator Community Today</p>
        </div>

      </div>

      <div className="auth-right">

        <div className="auth-card">

          <h2>Signup</h2>

          <input
            type="text"
            placeholder="Enter Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Create Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button onClick={handleSignup}>
            Create Account
          </button>

          <p>
            Already have account?
            <span onClick={() => setShowLogin(true)}>
              Login
            </span>
          </p>

        </div>

      </div>

    </div>
  );
}

export default Signup;