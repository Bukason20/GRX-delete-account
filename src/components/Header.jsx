import { ShieldCheck } from "lucide-react";

export default function Header() {
  return (
    <div className="mb-8 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FF006A] text-white shadow-lg">
        <ShieldCheck size={30} />
      </div>

      <h1 className="mt-6 text-3xl font-bold text-gray-800">
        Delete your GRX Account
      </h1>

      <p className="mt-3 text-gray-500">
        Securely verify your account before permanently deleting your data.
      </p>
    </div>
  );
}
