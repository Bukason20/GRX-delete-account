import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

export default function PasswordInput({ label, error, ...props }) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="space-y-2">
      <label className="block font-semibold text-gray-700">{label}</label>

      <div className="relative">
        <input
          type={showPassword ? "text" : "password"}
          className="
            w-full
            rounded-xl
            border
            border-gray-300
            px-4
            py-3
            pr-12
            outline-none
            transition
            focus:border-[#FF006A]
            focus:ring-4
            focus:ring-pink-100
          "
          {...props}
        />

        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="
            absolute
            right-3
            top-1/2
            -translate-y-1/2
            text-gray-500
            hover:text-[#FF006A]
          "
        >
          {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}
