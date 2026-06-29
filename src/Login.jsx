import { useState } from "react";

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegister, setIsRegister] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    const url = isRegister
      ? "http://localhost:3000/register"
      : "http://localhost:3000/login";

    fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    })
      .then((res) => res.json())
      .then((data) => {
        setMessage(data.message);
        if (data.token) {
          localStorage.setItem("token", data.token);
          onLogin(); // App এ জানাও login হয়েছে
        }
      });
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
      <div className="bg-gray-800 p-8 rounded-lg w-80">
        <h1 className="text-3xl font-bold mb-6 text-center">
          {isRegister ? "Register" : "Login"}
        </h1>

        <input
          className="w-full bg-gray-700 p-2 rounded mb-3"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className="w-full bg-gray-700 p-2 rounded mb-3"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {message && (
          <p className="text-yellow-400 mb-3 text-center">{message}</p>
        )}

        <button
          onClick={handleSubmit}
          className="w-full bg-green-500 p-2 rounded font-bold hover:bg-green-600 mb-3"
        >
          {isRegister ? "Register" : "Login"}
        </button>

        <button
          onClick={() => setIsRegister(!isRegister)}
          className="w-full text-gray-400 text-sm"
        >
          {isRegister
            ? "Already have account? Login"
            : "Don't have account? Register"}
        </button>
      </div>
    </div>
  );
}

export default Login;
