import { useNavigate } from "react-router-dom";
import Button from "../components/ui/Button";

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="w-[420px] bg-white p-6 rounded-md shadow-sm flex flex-col justify-end min-h-[650px]">

        <div className="mb-10">
          <h1 className="text-lg font-semibold">Welcome to PopX</h1>
          <p className="text-sm text-gray-500 mt-2">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <Button text="Create Account" onClick={() => navigate("/signup")} />

          <button
            onClick={() => navigate("/login")}
            className="w-full py-3 rounded-md bg-purple-100 text-sm"
          >
            Already Registered? Login
          </button>
        </div>

      </div>
    </div>
  );
};

export default Landing;