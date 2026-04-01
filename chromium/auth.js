import { LOGIN_ENDPOINT, FRONT_LOGIN_URL } from "./config.js";

/*
  Fonction utilisée par le popup principal de l’extension.
  Son rôle :
  1. vérifier si un JWT existe dans chrome.storage.local
  2. vérifier s’il n’est pas expiré
  3. si tout est bon, renvoyer le token pour autoriser le popup à continuer
  4. sinon, supprimer le token invalide/expiré
  5. récupérer l’URL de l’onglet courant
  6. ouvrir la page de login du front avec un paramètre returnTo
     pour pouvoir revenir plus tard sur cette même page
*/
export async function requirePopupAuth() {
   // On lit le JWT stocké localement dans l’extension
  const token = await getToken();

  // Si le token existe et qu’il n’est pas expiré,
  // on autorise le popup à poursuivre son exécution
  if (token && !isTokenExpired(token)) {
    return token;
  }

  // Si le token est absent ou expiré, on nettoie le stockage local
  await clearToken();

  // On récupère l’onglet actif pour connaître l’URL du site
  // sur lequel l’utilisateur était en train de travailler
  // et on ouvre la page de login du front avec un paramètre returnTo
  // pour pouvoir revenir plus tard sur cette même page
  const [tab] = await chrome.tabs.query({
    active: true,
    currentWindow: true
  });

  const currentUrl = tab?.url || "";
  const loginUrl = `${FRONT_LOGIN_URL}?returnTo=${encodeURIComponent(currentUrl)}`;

  // On ouvre la page de login dans un nouvel onglet
  await chrome.tabs.create({ url: loginUrl });

  // On renvoie null pour indiquer au popup qu’il doit s’arrêter ici
  return null;
}
// à supprimer en version finale
// Cette fonction redirige vers login.html pour le moment.
async function requireAuth() {
  const result = await chrome.storage.local.get(["jwt"]);
  const token = result.jwt || null;

  if (!token || isTokenExpired(token)) {
    await chrome.storage.local.remove(["jwt"]);
    window.location.href = "login.html";
    return null;
  }

  return token;
}

/*
function parseJwt(token) {
  try {
    const payload = token.split(".")[1];
    return JSON.parse(atob(payload));
  } catch {
    return null;
  }
}
*/
//plus robuste:
function parseJwt(token) {
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );

    return JSON.parse(jsonPayload);
  } catch (error) {
    return null;
  }
}

/*
  Vérifie si le JWT est expiré.
  Si le token est mal formé ou sans champ exp,
  on le considère comme invalide/expiré par sécurité.
*/
function isTokenExpired(token) {
  const payload = parseJwt(token);

  if (!payload || !payload.exp) {
    return true;
  }

  const now = Math.floor(Date.now() / 1000);
  return payload.exp < now;
}

//Lit le JWT depuis chrome.storage.local.
async function getToken() {
  const result = await chrome.storage.local.get(["jwt"]);
  return result.jwt || null;
}

//Sauvegarde le JWT dans chrome.storage.local.
async function saveToken(token) {
  await chrome.storage.local.set({ jwt: token });
}

//Supprime le JWT du stockage local.
async function clearToken() {
  await chrome.storage.local.remove(["jwt"]);
}

//Affiche la page de login (a supprmer en version finale)
function showLogin() {
  document.getElementById("login-view").classList.remove("hidden");
  document.getElementById("connected-view").classList.add("hidden");
}

//Affiche la page de connexion (a supprimer en version finale)
function showConnected() {
  document.getElementById("connected-view").classList.remove("hidden");
  document.getElementById("login-view").classList.add("hidden");
}

//Fonction utilisée par le popup actuel de l’extension.
async function checkAuth() {
  const token = await getToken();

  if (!token) {
    showLogin();
    return;
  }

  if (isTokenExpired(token)) {
    await clearToken();
    showLogin();
    return;
  }

  showConnected();
}

/*
  Fonction utilisée pour tester le login avec un fake token.
  Cette fonction est à supprimer en version finale.
*/
async function fakeLogin(email, password) {
  if (!email || !password) {
    throw new Error("Email et mot de passe requis.");
  }

  const payload = {
    email,
    exp: Math.floor(Date.now() / 1000) + 3600
  };

  const fakeToken = "header." + btoa(JSON.stringify(payload)) + ".signature";
  await saveToken(fakeToken);

  console.log(fakeToken);
}

// Fonction utilisée pour tester la connexion .
// Cette fonction est à supprimer en version finale.
async function loginRequest(email, password) {
  if (!email || !password) {
    throw new Error("Email et mot de passe requis.");
  }

  const response = await fetch(LOGIN_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      email,
      password
    })
  });

  if (!response.ok) {
    throw new Error("Email ou mot de passe invalide.");
  }

  const data = await response.json();
  console.log("Réponse login backend :", data);

  // nom de la propriété renvoyée par le backend
  const token =  data.access_token;

  if (!token) {
    throw new Error("Aucun token JWT reçu depuis le backend.");
  }

  await saveToken(token);
}

//Bloc de test du popup actuel de l’extension.
//A supprimer en version finale.
document.addEventListener("DOMContentLoaded", async () => {
/*
    await chrome.storage.local.set({
    jwt: "header." + btoa(JSON.stringify({ exp: Math.floor(Date.now() / 1000) + 3600 })) + ".signature"
  });
*/

  const form = document.getElementById("loginForm");
  const logoutBtn = document.getElementById("logoutBtn");
  const errorEl = document.getElementById("error");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    errorEl.textContent = "";

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    try {
      await loginRequest(email, password);
      await checkAuth();
    } catch (error) {
      errorEl.textContent = error.message;
    }
  });

  logoutBtn.addEventListener("click", async () => {
    await clearToken();
    showLogin();
  });

  await checkAuth();
});