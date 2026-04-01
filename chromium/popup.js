import { requirePopupAuth } from "./auth.js";
//import { ANALYZE_ENDPOINT } from "./config.js";

document.addEventListener("DOMContentLoaded", async () => {
  const token = await requirePopupAuth();
  // Si le token n'est pas valide, ferme le popup
  if (!token) {
    
    return;
  }

  // le reste du code du popup.js de la branche main ou detect-cgv-page
  //...
});
