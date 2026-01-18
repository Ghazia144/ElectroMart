import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();

    // Simple validation
    if (!email || !password) {
      setError("Please fill all fields");
      return;
    }

    // Save user in localStorage
    const user = { email, password };
    localStorage.setItem("user", JSON.stringify(user));
    localStorage.setItem("isLoggedIn", "true");

    navigate("/"); // redirect to home after signup
  };
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md max-md:w-2/3">
        <h2 className="text-2xl font-bold text-center mb-6">Create Account</h2>

 {error && <p className="text-red-500 mb-4">{error}</p>}    

 <form onSubmit={handleSignup}>
        {/* Email */}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-2 mb-4 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full px-4 py-2 mb-4 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Login Button */}
        <button type="submit" className="w-full bg-blue-800 text-white py-2 rounded-md hover:bg-blue-900">
          Signup
        </button>
</form>
        {/* Extra Links */}
        <div className="flex justify-between mt-4 text-sm">
          <span>Already have an account?</span>
          <Link to="/login" className="text-blue-600 hover:underline">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Signup;
