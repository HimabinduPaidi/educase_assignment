import { useNavigate } from "react-router-dom";

const Profile = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="w-[420px] bg-gray-100 flex flex-col justify-between rounded-md shadow-sm min-h-[650px]">

        <div>
          <div className="px-5 py-3 border-b border-gray-200 bg-white rounded-t-md">
            <h2 className="text-[18px] font-medium text-gray-700">
              Account Settings
            </h2>
          </div>

          <div className="px-5 py-5 flex items-center gap-5">
            <div className="relative">
              <img
                src="https://randomuser.me/api/portraits/women/44.jpg"
                alt="profile"
                className="w-16 h-16 rounded-full object-cover"
              />

              <div className="absolute bottom-0 right-0 w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-3.5 h-3.5 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 7h2l2-2h6l2 2h2a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9a2 2 0 012-2z"
                  />
                  <circle cx="12" cy="13" r="3" />
                </svg>
              </div>
            </div>

            <div>
              <p className="text-[15px] font-semibold text-gray-900">
                Marry Doe
              </p>
              <p className="text-[13px] text-gray-600">
                Marry@gmail.com
              </p>
            </div>
          </div>

          <div className="px-5 py-4">
            <p className="text-[14px] text-gray-700 leading-6">
              Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
              Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat,
              Sed Diam.
            </p>
          </div>
        </div>

        <div className="px-5 py-4 border-t border-gray-200">
          <button
            onClick={handleLogout}
            className="w-full py-3 text-sm font-medium text-white bg-purple-600 rounded-md"
          >
            Logout
          </button>
        </div>

      </div>
    </div>
  );
};

export default Profile;