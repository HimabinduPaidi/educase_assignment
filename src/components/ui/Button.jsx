const Button = ({ text, onClick, disabled }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`w-full py-3 rounded-md text-white text-sm font-medium ${
        disabled
          ? "bg-gray-300"
          : "bg-gradient-to-r from-purple-600 to-purple-500"
      }`}
    >
      {text}
    </button>
  );
};

export default Button;