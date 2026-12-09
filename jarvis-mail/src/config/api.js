const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "/api";

export const API = {
  BASE_URL: API_BASE_URL,

  SIGNUP: `${API_BASE_URL}/auth/signup`,
  LOGIN: `${API_BASE_URL}/auth/login`,
  LOGOUT: `${API_BASE_URL}/auth/account/logout`,
  CURRENT_USER: `${API_BASE_URL}/auth/me`,

  GOOGLE_LOGIN: `${API_BASE_URL}/auth/google`,
  GOOGLE_STATUS: `${API_BASE_URL}/auth/status`,

  SEND_EMAIL: `${API_BASE_URL}/email/test-send`,
  BULK_SEND_EMAIL: `${API_BASE_URL}/email/bulk-send`,
  SENT_EMAILS: `${API_BASE_URL}/email/sent`,

  PREVIEW_RECIPIENTS: `${API_BASE_URL}/recipients/preview`,
};

export default API;
