import { useState } from "react";

function Login({ role = "Admin", onLogin, onSignup }) {
  const [storeId, setStoreId] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const normalizedRole = String(role).toLowerCase();
  const isEmployee = normalizedRole === "employee";

  const handleLogin = (event) => {
    event.preventDefault();

    // Temporary frontend-only session.
    // Existing backend integration can replace this later.
    const user = {
      name: isEmployee ? "Employee" : "Admin",
      email,
      role: normalizedRole,
      storeId: isEmployee
        ? storeId.trim()
        : "frontend-demo-store",
    };

    localStorage.setItem(
      "retailiq_token",
      `frontend-demo-${normalizedRole}`
    );

    localStorage.setItem(
      "retailiq_user",
      JSON.stringify(user)
    );

    window.dispatchEvent(new Event("retailiq:auth"));

    if (onLogin) {
      onLogin();
    }

    if (isEmployee) {
      window.location.assign("/staff/stock");
    } else {
      window.location.assign("/app/dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">
      <div className="bg-white shadow-2xl rounded-2xl p-10 w-full max-w-lg auth-card-animation">
        <div className="text-5xl text-center mb-4 auth-logo-animation">
          🛒
        </div>

        <h1 className="text-3xl font-bold text-center text-blue-700">
          RetailIQ
        </h1>

        <p className="text-center text-gray-500 mt-2">
          Smart Retail Intelligence Platform
        </p>

        <p className="text-center text-blue-600 text-sm font-medium mt-3">
          {role} Login
        </p>

        <p className="text-center text-gray-400 text-sm mb-8">
          Welcome back! Please login to continue.
        </p>

        <form onSubmit={handleLogin}>
          {isEmployee && (
            <>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Store ID
              </label>

              <input
                type="text"
                value={storeId}
                onChange={(event) =>
                  setStoreId(event.target.value)
                }
                placeholder="Enter your store ID"
                required
                className="w-full border border-gray-300 rounded-xl p-3 mb-5 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-400"
              />
            </>
          )}

          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email Address
          </label>

          <input
            type="email"
            value={email}
            onChange={(event) =>
              setEmail(event.target.value)
            }
            placeholder="Enter your email"
            required
            className="w-full border border-gray-300 rounded-xl p-3 mb-5 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-400"
          />

          <label className="block text-sm font-medium text-gray-700 mb-2">
            Password
          </label>

          <input
            type="password"
            value={password}
            onChange={(event) =>
              setPassword(event.target.value)
            }
            placeholder="Enter your password"
            required
            className="w-full border border-gray-300 rounded-xl p-3 mb-3 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-400"
          />

          <div className="text-right mb-6">
            <button
              type="button"
              className="text-blue-600 text-sm hover:underline transition"
            >
              Forgot Password?
            </button>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold shadow-md transition-all duration-300 hover:bg-blue-700 hover:shadow-xl hover:-translate-y-1 active:scale-95"
          >
            Login
          </button>
        </form>

        {onSignup && (
          <p className="text-center mt-6 text-gray-600">
            Don't have an account?

            <button
              type="button"
              onClick={onSignup}
              className="text-blue-600 cursor-pointer font-semibold ml-1 hover:underline transition"
            >
              Sign Up
            </button>
          </p>
        )}
      </div>
    </div>
  );
}

export default Login;