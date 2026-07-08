export default function Card({ children }) {
  return (
    <div
      className="
        w-full
        max-w-md
        rounded-3xl
        bg-white
        shadow-xl
        border
        border-gray-100
        p-8
      "
    >
      {children}
    </div>
  );
}
