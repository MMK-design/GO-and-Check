/* Go & Check - Firebase Authentication & Cloud Sync */

import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAfRmG6FqFr1CFdEwDuuN63NczLpfUFc-w",
  authDomain: "go-and-check.firebaseapp.com",
  projectId: "go-and-check",
  storageBucket: "go-and-check.firebasestorage.app",
  messagingSenderId: "841443407700",
  appId: "1:841443407700:web:bc74b42d92cfeef46cbac1",
  measurementId: "G-KR91BKQSMX"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const provider = new GoogleAuthProvider();
provider.setCustomParameters({ prompt: "select_account" });

let currentUser = null;
let authReady = false;
let loginInProgress = false;
let isSignUpMode = false;

const $ = id => document.getElementById(id);

/* ---------- Helpers ---------- */

const ERROR_TEXT = {
  "auth/unauthorized-domain": "This domain is not authorized. Add it in Firebase Console > Authentication > Settings > Authorized domains.",
  "auth/operation-not-allowed": "This sign-in method is not enabled in Firebase Console.",
  "auth/popup-blocked": "The popup was blocked. Please allow popups and try again.",
  "auth/popup-closed-by-user": "The sign-in window was closed.",
  "auth/cancelled-popup-request": "Sign-in was cancelled. Please try again.",
  "auth/network-request-failed": "Network error. Check your connection.",
  "auth/too-many-requests": "Too many attempts. Please try again later.",
  "auth/invalid-email": "Invalid email address.",
  "auth/user-not-found": "No account found with this email.",
  "auth/wrong-password": "Incorrect password.",
  "auth/invalid-credential": "Invalid email or password.",
  "auth/email-already-in-use": "This email is already registered.",
  "auth/weak-password": "Password must be at least 6 characters."
};

function errorText(error) {
  return `${ERROR_TEXT[error?.code] || "Something went wrong."} (${error?.code || "unknown"})`;
}

function setMessage(id, text) {
  const el = $(id);
  if (el) {
    el.textContent = text;
    el.dataset.custom = "1";
  }
}

function isStandalone() {
  return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
}

function showLoginScreen(show) {
  const el = $("login-screen");
  if (el) el.style.display = show ? "flex" : "none";
}

function refreshLoginUI() {
  const googleBtn = $("loginGoogleBtn");
  if (googleBtn) {
    googleBtn.disabled = loginInProgress;
    if (loginInProgress) googleBtn.textContent = "...";
    else googleBtn.textContent = window.goCheckLabels?.googleLogin || "Continue with Google";
  }

  const submitBtn = $("authSubmitBtn");
  const toggleBtn = $("toggleAuthModeBtn");
  const emailInput = $("authEmail");
  const passwordInput = $("authPassword");
  const forgotBtn = $("forgotPasswordBtn");

  if (submitBtn) {
    submitBtn.disabled = loginInProgress;
    submitBtn.textContent = isSignUpMode ? "新規登録 (Sign Up)" : "ログイン (Login)";
  }
  if (toggleBtn) {
    toggleBtn.disabled = loginInProgress;
    toggleBtn.textContent = isSignUpMode
      ? "すでにアカウントをお持ちの方 (Login)"
      : "新規登録はこちら (Sign Up)";
  }
  if (emailInput) emailInput.disabled = loginInProgress;
  if (passwordInput) passwordInput.disabled = loginInProgress;
  if (forgotBtn) forgotBtn.disabled = loginInProgress;
}

/* ---------- Email / Password & Forgot Password ---------- */

async function handleEmailAuthSubmit(event) {
  event.preventDefault();
  if (loginInProgress) return;

  const email = $("authEmail")?.value.trim() || "";
  const password = $("authPassword")?.value || "";

  if (!email) {
    return setMessage("loginMessage", "メールアドレスを入力してください。");
  }
  if (!password) {
    return setMessage("loginMessage", "パスワードを入力してください。");
  }
  if (isSignUpMode && password.length < 6) {
    return setMessage("loginMessage", "パスワードは6文字以上で入力してください。");
  }

  loginInProgress = true;
  refreshLoginUI();
  setMessage("loginMessage", isSignUpMode ? "アカウント作成中..." : "ログイン中...");

  try {
    if (isSignUpMode) {
      await createUserWithEmailAndPassword(auth, email, password);
      setMessage("loginMessage", "アカウントを作成しました！");
    } else {
      await signInWithEmailAndPassword(auth, email, password);
      setMessage("loginMessage", "ログイン成功！");
    }
  } catch (error) {
    console.error("Email Auth Error:", error);
    setMessage("loginMessage", errorText(error));
  } finally {
    loginInProgress = false;
    refreshLoginUI();
  }
}

function handleToggleAuthMode() {
  if (loginInProgress) return;
  isSignUpMode = !isSignUpMode;
  setMessage("loginMessage", "");
  refreshLoginUI();
}

async function handleForgotPassword() {
  if (loginInProgress) return;

  const email = $("authEmail")?.value.trim() || "";
  if (!email) {
    $("authEmail")?.focus();
    return setMessage("loginMessage", "パスワードリセット用のメールアドレスを入力してください。");
  }

  loginInProgress = true;
  refreshLoginUI();
  setMessage("loginMessage", "パスワード再設定メールを送信中...");

  try {
    await sendPasswordResetEmail(auth, email);
    setMessage("loginMessage", "パスワード再設定メールを送信しました。受信トレイ（迷惑メールも）を確認してください。");
  } catch (error) {
    console.error("Forgot Password Error:", error);
    setMessage("loginMessage", errorText(error));
  } finally {
    loginInProgress = false;
    refreshLoginUI();
  }
}

/* ---------- Google Login ---------- */

async function handleGoogleLogin() {
  if (loginInProgress) return;
  loginInProgress = true;
  refreshLoginUI();
  setMessage("loginMessage", "Signing in with Google...");

  try {
    if (isStandalone()) {
      await signInWithRedirect(auth, provider); // popup is unreliable in installed PWAs
      return;
    }
    await signInWithPopup(auth, provider);
    setMessage("loginMessage", "Login successful!");
  } catch (error) {
    console.error("Google Login Error:", error);
    const fallback = ["auth/popup-blocked", "auth/operation-not-supported-in-this-environment"];
    if (fallback.includes(error.code)) {
      try {
        await signInWithRedirect(auth, provider);
        return;
      } catch (e) {
        error = e;
      }
    }
    setMessage("loginMessage", errorText(error));
  } finally {
    loginInProgress = false;
    refreshLoginUI();
  }
}

getRedirectResult(auth).catch(error => {
  console.error("Redirect Login Error:", error);
  setMessage("loginMessage", errorText(error));
});

/* ---------- Sign out ---------- */

async function handleSignOut() {
  try {
    await signOut(auth);
  } catch (error) {
    console.error("Sign Out Error:", error);
  }
}

/* ---------- Firestore ---------- */

function getUserDataRef() {
  if (!currentUser) throw new Error("Please sign in before accessing cloud data.");
  return doc(db, "users", currentUser.uid, "appData", "main");
}

async function saveCloudData(data) {
  await setDoc(getUserDataRef(), { data, updatedAt: serverTimestamp() }, { merge: true });
  return true;
}

async function loadCloudData() {
  const snapshot = await getDoc(getUserDataRef());
  return snapshot.exists() ? (snapshot.data().data ?? null) : null;
}

window.goCheckCloud = {
  save: saveCloudData,
  load: loadCloudData,
  getUser: () => currentUser,
  isReady: () => authReady,
  signOut: handleSignOut
};

/* ---------- Auth listener ---------- */

onAuthStateChanged(auth, user => {
  currentUser = user;
  authReady = true;
  showLoginScreen(!user);
  refreshLoginUI();
  window.dispatchEvent(new CustomEvent("goCheckAuthChanged", { detail: { user } }));
});

/* ---------- Init ---------- */

function initializeLoginUI() {
  const googleBtn = $("loginGoogleBtn");
  if (googleBtn && !googleBtn.dataset.authBound) {
    googleBtn.dataset.authBound = "true";
    googleBtn.addEventListener("click", handleGoogleLogin);
  }

  const authForm = $("authForm");
  if (authForm && !authForm.dataset.authBound) {
    authForm.dataset.authBound = "true";
    authForm.addEventListener("submit", handleEmailAuthSubmit);
  }

  const toggleBtn = $("toggleAuthModeBtn");
  if (toggleBtn && !toggleBtn.dataset.authBound) {
    toggleBtn.dataset.authBound = "true";
    toggleBtn.addEventListener("click", handleToggleAuthMode);
  }

  const forgotBtn = $("forgotPasswordBtn");
  if (forgotBtn && !forgotBtn.dataset.authBound) {
    forgotBtn.dataset.authBound = "true";
    forgotBtn.addEventListener("click", handleForgotPassword);
  }

  const logoutBtn = $("headerLogoutBtn");
  if (logoutBtn && !logoutBtn.dataset.authBound) {
    logoutBtn.dataset.authBound = "true";
    logoutBtn.addEventListener("click", handleSignOut);
  }

  refreshLoginUI();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeLoginUI);
} else {
  initializeLoginUI();
}