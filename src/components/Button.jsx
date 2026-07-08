export default function Button({
  children,
  variant = "primary",
  type = "button",
  loading = false,
  disabled = false,
  className = "",
  ...props
}) {
  const variants = {
    primary: "bg-[#FF006A] hover:bg-[#E50061] text-white",

    secondary: "bg-gray-100 hover:bg-gray-200 text-gray-700",

    danger: "bg-red-600 hover:bg-red-700 text-white",
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`
        w-full
        rounded-xl
        px-5
        py-3.5
        font-semibold
        transition-all
        duration-300
        disabled:opacity-50
        disabled:cursor-not-allowed
        flex
        items-center
        justify-center
        gap-2
        ${variants[variant]}
        ${className}
      `}
      {...props}
    >
      {loading && (
        <div className="h-5 w-5 rounded-full border-2 border-white border-t-transparent animate-spin" />
      )}

      {children}
    </button>
  );
}
