import axios from "axios";

/**
 * ==========================================================
 * GRX API
 * ==========================================================
 */

const api = axios.create({
  baseURL: "http://92.113.29.160:8000/api",
  timeout: 15000,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

/**
 * ==========================================================
 * Authentication
 * ==========================================================
 */

/**
 * Login user.
 *
 * This is ONLY used to verify that the person requesting
 * account deletion actually owns the account.
 *
 * POST /account/login/
 */
export const login = async ({ email, password }) => {
  const response = await api.post("/account/login/", {
    email,
    password,
  });

  return response.data;
};

/**
 * ==========================================================
 * Account
 * ==========================================================
 */

/**
 * Get currently authenticated user.
 *
 * GET /account/me/
 */
export const getCurrentUser = async (accessToken) => {
  const response = await api.get("/account/me/", {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  return response.data;
};

/**
 * Permanently delete account.
 *
 * DELETE /account/delete/
 *
 * Backend returns:
 * 204 No Content
 */
export const deleteAccount = async (accessToken) => {
  await api.delete("/account/delete/", {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  return true;
};

/**
 * ==========================================================
 * Default Export
 * ==========================================================
 */

export default api;
