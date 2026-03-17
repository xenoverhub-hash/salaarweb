import netlifyIdentity from "netlify-identity-widget";

let initialized = false;

export function initIdentity() {
  if (initialized) return netlifyIdentity;
  netlifyIdentity.init();
  initialized = true;
  return netlifyIdentity;
}

export function getCurrentUser() {
  return initIdentity().currentUser();
}

export function getUserToken() {
  const user = getCurrentUser();
  return user ? user.token?.access_token : "";
}

export function openIdentity(mode = "login") {
  const widget = initIdentity();
  widget.open(mode);
}

export function logoutIdentity() {
  const user = getCurrentUser();
  if (user) {
    user.logout();
  }
}

export function onIdentity(eventName, callback) {
  initIdentity().on(eventName, callback);
}

export function offIdentity(eventName, callback) {
  initIdentity().off(eventName, callback);
}

export function getUserRoles(user) {
  return user?.app_metadata?.authorization?.roles || [];
}

export function isAdminUser(user) {
  return getUserRoles(user).includes("admin");
}