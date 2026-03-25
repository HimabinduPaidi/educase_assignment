const Input = ({ label, name, type, value, onChange }) => {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs text-purple-600 font-medium">
        {label}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={`Enter ${label.replace("*", "")}`}
        className="border rounded-md px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-purple-500"
      />
    </div>
  );
};

export default Input;