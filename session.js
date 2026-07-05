// assets/session.js
// Since Firebase Authentication is not used, "who is logged in" is tracked
// purely on the client with localStorage, pointing at a document id in the
// Firestore "users" collection.

const KEY = "smartResolve_currentUser";

export function setSession(user) {
  localStorage.setItem(KEY, JSON.stringify(user));
}

export function getSession() {
  const raw = localStorage.getItem(KEY);
  return raw ? JSON.parse(raw) : null;
}

export function clearSession() {
  localStorage.removeItem(KEY);
}

export function requireSession(redirectTo = "../login_page/code.html") {
  const user = getSession();
  if (!user) {
    window.location.href = redirectTo;
    return null;
  }
  return user;
}
