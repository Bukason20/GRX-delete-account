export default function LoadingSpinner({ size = 24 }) {
  return (
    <div
      style={{
        width: size,
        height: size,
      }}
      className="
        rounded-full
        border-4
        border-[#FF006A]
        border-t-transparent
        animate-spin
      "
    />
  );
}
