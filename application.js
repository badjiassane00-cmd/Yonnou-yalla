const routeur = {
    '#accueil': './accueil.js',
    '#profil': './profil.js',
    '#inscription' : './inscription.js'
};

async function naviguer() {
    const hash = window.location.hash || '#accueil';
    const chemin = routeur[hash];

    if (chemin) {

        const page = await import(chemin);
        document.getElementById('ecran').innerHTML = page.html;
        page.afterRender();
    }
}

document.getElementById('btnAcc').addEventListener('click', () => window.location.hash = '#accueil');
document.getElementById('btnPro').addEventListener('click', () => window.location.hash = '#profil');
document.getElementById('btnIns').addEventListener('click', () => window.location.hash = '#inscription');


window.addEventListener('hashchange', naviguer);
window.addEventListener('load', naviguer);
