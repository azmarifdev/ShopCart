import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_APIKEY,
  authDomain: import.meta.env.VITE_AUTHDOMAIN,
  projectId: import.meta.env.VITE_PROJECTID,
  storageBucket: import.meta.env.VITE_STORAGEBUCKET,
  messagingSenderId: import.meta.env.VITE_MESSAGINGSENDERID,
  appId: import.meta.env.VITE_APPID,
  measurementId: import.meta.env.VITE_MEASUREMENTID,
};

const requiredConfigKeys = [
  "apiKey",
  "authDomain",
  "projectId",
  "storageBucket",
  "messagingSenderId",
  "appId",
];

const hasRequiredValues = requiredConfigKeys.every((key) => {
  const value = firebaseConfig[key];
  return typeof value === "string" && value.trim() !== "" && value !== "undefined";
});

const looksLikeFirebaseApiKey = /^AIza[0-9A-Za-z_-]{20,}$/.test(
  firebaseConfig.apiKey || ""
);

export const isFirebaseConfigured = hasRequiredValues && looksLikeFirebaseApiKey;

const app = isFirebaseConfigured ? initializeApp(firebaseConfig) : null;

if (!isFirebaseConfigured) {
  console.warn(
    "Firebase is not configured correctly. Set valid VITE_* Firebase env vars."
  );
}

if (app && typeof window !== "undefined") {
  isSupported()
    .then((supported) => {
      if (supported) getAnalytics(app);
    })
    .catch(() => {});
}

export default app;
