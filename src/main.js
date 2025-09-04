import { renderTimeline } from "./services/timelineService";
import { chuck } from "./services/chuckServices";

console.log('Hello World from main.js')

//Page timeline
document.addEventListener('DOMContentLoaded', () => {
    renderTimeline('#timeline');
});

//Appel de l'API chuck pour le h1 
chuck();

//On teste les variables d'environemment
// console.log(import.meta.env.VITE_SOME_KEY) // "123"
// console.log(import.meta.env.DB_PASSWORD) // undefined

const monSite = document.getElementById('monSite');

const siteName = "Mon site de fou furieux";
if (monSite){
    monSite.textContent = siteName;
}

// async function loadJoke() {
//     try{
//         const response = await fetch('https://blague-api.vercel.app/api?mode=dark');
//         const data = await response.json();
//         const joke = data.joke;

//         monSite.textContent = `Mon site - ${data.blague} ... ${data.reponse}`;
//     }catch (err){
//         monSite.textContent = 'Zéro blague dispo - déso';
//     }
// }
//loadJoke();

//Date footer dynamique
// const footer = document.getElementById('copyright-date');
// const currentYear = new Date().getFullYear();
// footer.textContent = `Copyright © ${currentYear} - Tous droits réservés par ${siteName}`;


