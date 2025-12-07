export default function Input({ label, name, type = "text", value, onChange, placeholder }) {
  return (
    <div>
      <label className="block mb-1 font-medium">{label}</label>
      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full border px-4 py-2 rounded-lg"
        required
      />
    </div>
  );
}
