import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";
import toast, { Toaster } from "react-hot-toast";

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState([]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError([]);
    setLoading(true);

    try {
      await register(form);
      navigate("/login");
      toast.success("User Registeration success");
    } catch (err) {
      const data = err.response?.data;
      const fieldMessages = (data?.errors || []).map(
        (e) => Object.values(e)[0],
      );
      const errorMessage = fieldMessages.length
        ? fieldMessages.join(", ")
        : data?.message || "Something went wrong";

      setError(fieldMessages.length ? fieldMessages : [errorMessage]);

      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "h-12 w-full rounded-xl border border-gray-300 bg-white px-4 text-base outline-none transition focus:border-[#C2410C] focus:ring-2 focus:ring-[#C2410C]/20";

  return (
    <div className="flex min-h-dvh flex-col bg-[#FAFAF7] px-5 py-6 sm:items-center sm:justify-center sm:py-10">
      <div className="w-full sm:max-w-md sm:rounded-2xl sm:border sm:border-gray-200 sm:bg-white sm:p-8 sm:shadow-sm">
        <Link to="/" className="text-2xl font-bold text-black">
          One<span className="text-[#C2410C]">Pick</span>
        </Link>

        <h1 className="mt-6 text-2xl font-bold">Create your account</h1>
        <p className="mt-1 text-gray-600">Join OnePick in a minute.</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="name" className="mb-1 block text-sm font-medium">
              Full name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={form.name}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={form.email}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-1 block text-sm font-medium"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                required
                minLength={8}
                value={form.password}
                onChange={handleChange}
                className={`${inputClass} pr-16`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-pressed={showPassword}
                aria-label="Show password"
                className="absolute inset-y-0 right-0 px-4 text-sm font-medium text-gray-600 hover:text-black"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            <p className="mt-1 text-xs text-gray-500">At least 8 characters.</p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#C2410C] font-semibold text-white transition hover:bg-[#9A3412] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? (
              <>
                <svg
                  className="h-5 w-5 animate-spin"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    className="opacity-25"
                  />
                  <path
                    d="M4 12a8 8 0 018-8"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
                Creating account...
              </>
            ) : (
              "Create account"
            )}
          </button>
        </form>

        <p className="mt-4 text-xs leading-relaxed text-gray-500">
          By signing up you agree to our{" "}
          <Link to="/terms" className="underline">
            Terms
          </Link>{" "}
          and{" "}
          <Link to="/privacy" className="underline">
            Privacy Policy
          </Link>
          .
        </p>

        <p className="mt-6 text-center text-sm text-gray-700">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-[#C2410C] underline underline-offset-4"
          >
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
