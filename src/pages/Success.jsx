import { CheckCircle2 } from "lucide-react";
import Button from "../components/Button";
import Card from "../components/Card";

export default function Success() {
  return (
    <div className="flex min-h-screen items-center justify-center px-5">
      <Card>
        <div className="text-center">
          <div
            className="
              mx-auto
              flex
              h-24
              w-24
              items-center
              justify-center
              rounded-full
              bg-green-100
            "
          >
            <CheckCircle2 size={60} className="text-green-600" />
          </div>

          <h1 className="mt-8 text-3xl font-bold text-gray-800">
            Account Deleted
          </h1>

          <p className="mt-4 leading-7 text-gray-500">
            Your GRX account has been permanently deleted.
            <br />
            <br />
            All personal information, saved data and associated records have
            been removed.
            <br />
            <br />
            Thank you for using GRX.
          </p>

          <div className="mt-10">
            <Button onClick={() => (window.location.href = "https://grx.com")}>
              Return to GRX
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
