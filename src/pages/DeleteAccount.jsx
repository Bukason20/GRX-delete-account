import { useRef, useState } from "react";
import Card from "../components/Card";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Input from "../components/Input";
import PasswordInput from "../components/PasswordInput";
import Button from "../components/Button";
import Alert from "../components/Alert";
import Modal from "../components/Modal";

import { login, getCurrentUser, deleteAccount } from "../services/api";

import { useNavigate } from "react-router-dom";

export default function DeleteAccount() {
  const navigate = useNavigate();

  // Store the access token temporarily.
  // We intentionally avoid putting it in React state.
  const accessTokenRef = useRef(null);

  const [user, setUser] = useState(null);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [agree, setAgree] = useState(false);

  const [loading, setLoading] = useState(false);

  const [showModal, setShowModal] = useState(false);

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setError("");

    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email);

  const canSubmit = emailIsValid && formData.password.trim() !== "" && agree;

  /**
   * Verify account ownership
   */
  const handleVerify = async (e) => {
    e.preventDefault();

    if (!canSubmit) return;

    try {
      setLoading(true);
      setError("");

      // Login
      const auth = await login(formData);

      accessTokenRef.current = auth.access;

      // Get authenticated user's profile
      const profile = await getCurrentUser(auth.access);

      setUser(profile);

      setShowModal(true);
    } catch (err) {
      accessTokenRef.current = null;

      setUser(null);

      setError(
        err.response?.data?.detail ||
          err.response?.data?.message ||
          "Invalid email or password.",
      );
    } finally {
      setLoading(false);
    }
  };

  /**
   * Permanently delete account
   */
  const handleDelete = async () => {
    try {
      setLoading(true);

      await deleteAccount(accessTokenRef.current);

      // Cleanup
      accessTokenRef.current = null;

      setUser(null);

      navigate("/success");
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          err.response?.data?.message ||
          "Unable to delete account.",
      );
    } finally {
      setLoading(false);

      setShowModal(false);
    }
  };

  /**
   * Close modal
   */
  const handleCloseModal = () => {
    if (loading) return;

    accessTokenRef.current = null;

    setUser(null);

    setShowModal(false);
  };

  return (
    <>
      <div className="flex min-h-screen items-center justify-center px-5 py-10 overflow-hidden">
        <Card>
          <Header />

          {error && (
            <div className="mb-6">
              <Alert type="error" message={error} />
            </div>
          )}

          <form className="space-y-6" onSubmit={handleVerify}>
            <Input
              label="Email Address"
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
            />

            <PasswordInput
              label="Password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
            />

            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
                className="mt-1 h-5 w-5 accent-[#FF006A]"
              />

              <span className="text-sm leading-6 text-gray-600">
                I understand that deleting my account is permanent and cannot be
                undone.
              </span>
            </label>

            <Button
              type="submit"
              disabled={!canSubmit}
              loading={loading && !showModal}
            >
              {loading && !showModal
                ? "Verifying Account..."
                : "Delete Account"}
            </Button>
          </form>

          <Footer />
        </Card>
      </div>

      <Modal
        open={showModal}
        loading={loading && showModal}
        user={user}
        onClose={handleCloseModal}
        onConfirm={handleDelete}
      />
    </>
  );
}
