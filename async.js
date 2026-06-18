
const bouton = document.getElementById('btn-commander');
const statut = document.getElementById('statut');


function preparerCafe() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve("☕ Votre café est prêt ! Bon appétit.");
        }, 2000);
    });
}


async function gererCommande() {
   
    statut.innerText = "⏳ Préparation en cours... (2 secondes)";

  
    const resultat = await preparerCafe();

  
    statut.innerText = resultat;
  
    bouton.disabled = false;
}

bouton.addEventListener('click', gererCommande);
