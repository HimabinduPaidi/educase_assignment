import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

const Login = () => {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = () => {
    if (!form.email || !form.password) return;

    localStorage.setItem("isLoggedIn", true);
    navigate("/profile");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="w-[420px] bg-white p-6 rounded-md shadow-sm flex flex-col gap-4 min-h-[650px]">

        <h2 className="text-lg font-semibold">Signin to your PopX account</h2>
        <p className="text-sm text-gray-500 mt-2">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>

        <Input
          label="Email Address *"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
        />

        <Input
          label="Password *"
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
        />

        <Button
          text="Login"
          onClick={handleLogin}
          disabled={!form.email || !form.password}
        />
        <p className="text-sm text-center text-gray-500 mt-2">
  Don’t have an account?{" "}
  <span
    onClick={() => navigate("/signup")}
    className="text-purple-600 cursor-pointer font-medium"
  >
    Sign up
  </span>
</p>

      </div>
    </div>
  );
};


export default Login;