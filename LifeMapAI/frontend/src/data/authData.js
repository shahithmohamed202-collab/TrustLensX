import { createUser, setActiveUserId } from "./travelData";

const AUTH_DATA_KEY = "lifeMapAuthData";

const createEmptyAuthStore = () => ({
  currentAccountEmail: null,
  accounts: {},
});

const getRawAuthStore = () => {
  try {
    const raw = localStorage.getItem(AUTH_DATA_KEY);
    if (!raw) {
      const initial = createEmptyAuthStore();
      localStorage.setItem(AUTH_DATA_KEY, JSON.stringify(initial));
      return initial;
    }

    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") {
      throw new Error("Invalid auth store");
    }

    return {
      currentAccountEmail: parsed.currentAccountEmail || null,
      accounts: typeof parsed.accounts === "object" && parsed.accounts ? parsed.accounts : {},
    };
  } catch {
    const initial = createEmptyAuthStore();
    localStorage.setItem(AUTH_DATA_KEY, JSON.stringify(initial));
    return initial;
  }
};

const saveAuthStore = (store) => {
  localStorage.setItem(AUTH_DATA_KEY, JSON.stringify(store));
};

const normalizeEmail = (value) =>
  typeof value === "string" ? value.trim().toLowerCase() : "";

const sanitizeAccount = (account) => {
  if (!account) return null;
  const { password, ...rest } = account;
  return rest;
};

export const getCurrentAccount = () => {
  const store = getRawAuthStore();
  return sanitizeAccount(store.accounts[store.currentAccountEmail] || null);
};

export const getRegisteredAccounts = () => {
  const store = getRawAuthStore();
  return Object.values(store.accounts).map(sanitizeAccount);
};

export const createAccount = ({ name, email, password }) => {
  const normalizedEmail = normalizeEmail(email);
  const normalizedName =
    (typeof name === "string" ? name.trim() : "") ||
    normalizedEmail.split("@")[0] ||
    "Traveler";

  if (!normalizedEmail || !password || !password.trim()) {
    return null;
  }

  const store = getRawAuthStore();
  if (store.accounts[normalizedEmail]) {
    return null;
  }

  store.accounts[normalizedEmail] = {
    email: normalizedEmail,
    name: normalizedName,
    password: password.trim(),
  };

  store.currentAccountEmail = normalizedEmail;
  saveAuthStore(store);

  createUser(normalizedName);
  setActiveUserId(normalizedName);

  return sanitizeAccount(store.accounts[normalizedEmail]);
};

export const loginAccount = (email, password) => {
  const normalizedEmail = normalizeEmail(email);
  const store = getRawAuthStore();
  const account = store.accounts[normalizedEmail];
  if (!account || account.password !== (password || "").trim()) {
    return null;
  }

  store.currentAccountEmail = normalizedEmail;
  saveAuthStore(store);
  setActiveUserId(account.name);

  return sanitizeAccount(account);
};

export const loginWithPhoneNumber = (phoneNumber) => {
  const sanitizedPhone = (phoneNumber || "").replace(/\D/g, "");
  if (!sanitizedPhone) return null;

  const syntheticEmail = `+${sanitizedPhone}@lifemap.local`;
  const store = getRawAuthStore();

  if (!store.accounts[syntheticEmail]) {
    store.accounts[syntheticEmail] = {
      email: syntheticEmail,
      name: `Traveler ${sanitizedPhone.slice(-4)}`,
      password: "",
      phoneNumber: sanitizedPhone,
    };
  }

  store.currentAccountEmail = syntheticEmail;
  saveAuthStore(store);
  createUser(store.accounts[syntheticEmail].name);
  setActiveUserId(store.accounts[syntheticEmail].name);

  return sanitizeAccount(store.accounts[syntheticEmail]);
};

export const resetPassword = (email) => {
  const normalizedEmail = normalizeEmail(email);
  const store = getRawAuthStore();
  if (!store.accounts[normalizedEmail]) {
    return false;
  }

  // In a production integration, this would trigger Firebase or EmailJS.
  return true;
};

export const logoutAccount = () => {
  const store = getRawAuthStore();
  store.currentAccountEmail = null;
  saveAuthStore(store);
  return null;
};
