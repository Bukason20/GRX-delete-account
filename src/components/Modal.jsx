import { AlertTriangle, Mail, Phone, ShieldCheck, User } from "lucide-react";

import Button from "./Button";

function InfoRow({ icon, label, value }) {
  return (
    <div className="flex items-center justify-between border-b border-gray-100 py-3 last:border-b-0">
      <div className="flex items-center gap-3 text-gray-600">
        <div className="text-[#FF006A]">{icon}</div>

        <span className="text-sm font-medium">{label}</span>
      </div>

      <span className="max-w-[180px] text-right text-sm font-semibold text-gray-800">
        {value || "-"}
      </span>
    </div>
  );
}

export default function Modal({
  open,
  user,
  loading = false,
  onClose,
  onConfirm,
}) {
  if (!open) return null;

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-5 h-fit">
      <div className="w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl animate-in fade-in zoom-in duration-200">
        {/* Header */}

        <div className="bg-[#FF006A] px-8 py-8 text-center text-white">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white/20">
            <AlertTriangle size={36} />
          </div>

          <h2 className="mt-5 text-3xl font-bold">Delete Account</h2>

          <p className="mt-2 text-pink-100 leading-6">
            We've successfully verified your identity.
          </p>
        </div>

        {/* Body */}

        <div className="p-8">
          <p className="text-center text-gray-500 leading-7">
            Please review the account information below before permanently
            deleting your account.
          </p>

          {/* User Details */}

          <div className="mt-8 rounded-2xl border border-gray-200 bg-gray-50 p-5">
            <InfoRow
              icon={<User size={18} />}
              label="Full Name"
              value={user?.full_name}
            />

            <InfoRow
              icon={<Mail size={18} />}
              label="Email"
              value={user?.email}
            />

            <InfoRow
              icon={<Phone size={18} />}
              label="Phone Number"
              value={user?.phone_number}
            />

            <InfoRow
              icon={<ShieldCheck size={18} />}
              label="Account Level"
              value={user?.level}
            />
          </div>

          {/* Warning */}

          <div className="mt-8 rounded-2xl border border-red-200 bg-red-50 p-5">
            <h3 className="font-semibold text-red-700">Before you continue</h3>

            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-red-600">
              <li>Your account will be permanently deleted.</li>

              <li>Your personal information will be removed.</li>

              <li>Your transaction history may no longer be accessible.</li>

              <li>This action cannot be undone.</li>
            </ul>
          </div>

          {/* Buttons */}

          <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row">
            <Button variant="secondary" disabled={loading} onClick={onClose}>
              Cancel
            </Button>

            <Button
              variant="danger"
              loading={loading}
              disabled={loading}
              onClick={onConfirm}
            >
              {loading ? "Deleting Account..." : "Delete Forever"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
