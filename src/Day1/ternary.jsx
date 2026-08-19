import { useState } from "react";

function Ternary() {

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  function handleLogin() {
    setIsLoggedIn(!isLoggedIn);
  }

  return (
    <div>
      <h1>Ternary Operator Example</h1>

      <h2>
        {isLoggedIn ? "Welcome User 👋" : "Please Login 🔐"}
      </h2>

      <button onClick={handleLogin}>
        {isLoggedIn ? "Logout" : "Login"}
      </button>
    </div>
  );
}

export default Ternary;