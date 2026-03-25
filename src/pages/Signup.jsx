import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { toast } from "react-toastify";

const Signup = () => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    company: "",
  });

  const [isAgency, setIsAgency] = useState("yes");

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = () => {
    const { name, phone, email, password } = form;

    if (!name || !phone || !email || !password) return;

    localStorage.setItem("user", JSON.stringify(form));

    toast.success("Registration successful");

    setTimeout(() => {
      navigate("/login");
    }, 1500);
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="w-[420px] bg-white p-6 rounded-md shadow-sm flex flex-col gap-4 min-h-[650px]">

        <h2 className="text-lg font-semibold">Create your PopX account</h2>

        <Input label="Full Name *" name="name" value={form.name} onChange={handleChange} />
        <Input label="Phone number *" name="phone" value={form.phone} onChange={handleChange} />
        <Input label="Email address *" name="email" value={form.email} onChange={handleChange} />
        <Input label="Password *" name="password" type="password" value={form.password} onChange={handleChange} />
        <Input label="Company name" name="company" value={form.company} onChange={handleChange} />

        <div className="flex flex-col gap-2 text-sm">
          <p>Are you an Agency?</p>
          <div className="flex gap-4">
            <label>
              <input type="radio" checked={isAgency === "yes"} onChange={() => setIsAgency("yes")} /> Yes
            </label>
            <label>
              <input type="radio" checked={isAgency === "no"} onChange={() => setIsAgency("no")} /> No
            </label>
          </div>
        </div>

        <Button
          text="Create Account"
          onClick={handleSignup}
          disabled={!form.name || !form.phone || !form.email || !form.password}
        />

        <p className="text-sm text-center text-gray-500 mt-2">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-purple-600 cursor-pointer font-medium"
          >
            Login
          </span>
        </p>

      </div>
    </div>
  );
};

export default Signup;