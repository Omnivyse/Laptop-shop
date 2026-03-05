const sessions = new Set();

const COOKIE_NAME = "admin_session";

export function createSession() {
  const token = crypto.randomUUID();
  sessions.add(token);
  return token;
}

export function getSessionFromRequest(request) {
  let token = null;
  if (request.cookies && typeof request.cookies.get === "function") {
    token = request.cookies.get(COOKIE_NAME)?.value;
  }
  if (!token && request.headers && typeof request.headers.get === "function") {
    const cookieHeader = request.headers.get("cookie");
    if (cookieHeader) {
      const match = cookieHeader.match(new RegExp(`${COOKIE_NAME}=([^;]+)`));
      if (match) token = match[1].trim();
    }
  }
  if (!token || !sessions.has(token)) return null;
  return token;
}

export function destroySession(request) {
  let token = null;
  if (request.cookies && typeof request.cookies.get === "function") {
    token = request.cookies.get(COOKIE_NAME)?.value;
  }
  if (!token && request.headers && typeof request.headers.get === "function") {
    const cookieHeader = request.headers.get("cookie");
    if (cookieHeader) {
      const match = cookieHeader.match(new RegExp(`${COOKIE_NAME}=([^;]+)`));
      if (match) token = match[1].trim();
    }
  }
  if (token) sessions.delete(token);
}

export function isAuthenticated(request) {
  return !!getSessionFromRequest(request);
}

export function getCookieName() {
  return COOKIE_NAME;
}

export function validateSessionToken(token) {
  return !!token && sessions.has(token);
}
