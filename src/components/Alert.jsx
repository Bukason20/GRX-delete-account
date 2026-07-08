import { AlertCircle, CheckCircle } from "lucide-react";

export default function Alert({ type = "error", message }) {
  const styles = {
    error: "border-red-200 bg-red-50 text-red-700",

    success: "border-green-200 bg-green-50 text-green-700",
  };

  return (
    <div
      className={`
        flex
        items-start
        gap-3
        rounded-xl
        border
        p-4
        ${styles[type]}
      `}
    >
      {type === "error" ? <AlertCircle size={20} /> : <CheckCircle size={20} />}

      <span>{message}</span>
    </div>
  );
}
