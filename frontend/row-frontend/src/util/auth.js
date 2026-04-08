export const setToken = (token) => {
  localStorage.setItem("token", token);
};

export const getToken = () => {
  return localStorage.getItem("token");
};

export const removeToken = () => {
  localStorage.removeItem("token");
};

export const isLoggedIn = () => {
  return !!localStorage.getItem("token");
};

// Decodes JWT payload for display purposes only.
// All authorization decisions must be verified server-side.
export const parseToken = (token) => {
  try {
    const base64 = token.split(".")[1];
    return JSON.parse(atob(base64));
  } catch {
    return null;
  }
};

export const getRole = () => {
  const token = getToken();
  if (!token) return null;
  const payload = parseToken(token);
  return payload ? payload.role : null;
};