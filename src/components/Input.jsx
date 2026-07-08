export default function Input({ label, error, className = "", ...props }) {
  return (
    <div className="space-y-2">
      <label className="block font-semibold text-gray-700">{label}</label>

      <input
        className={`
          w-full
          rounded-xl
          border
          border-gray-300
          px-4
          py-3
          outline-none
          transition
          focus:border-[#FF006A]
          focus:ring-4
          focus:ring-pink-100
          ${className}
        `}
        {...props}
      />

      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}
