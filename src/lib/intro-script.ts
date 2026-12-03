export const INTRO_KEY = "intro-seen";

/**
 * Roda antes da primeira pintura (no <head>): pula a intro se ela já foi vista
 * nesta sessão ou se o usuário prefere menos movimento.
 */
export const introSkipScript = `(function(){try{if(sessionStorage.getItem("${INTRO_KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.intro="skip"}catch(e){}})()`;
