const bouton = document.getElementById('btn-commander');
const statut = document.getElementById('statut');

function preparerCafe(actionAFeuApres) {
  
    setTimeout(function() {
        const resultat = "☕ Café servi !";
      
        actionAFeuApres(resultat); 
    }, 2000);
}


bouton.addEventListener('click', function() {
    statut.innerText = "⏳ En préparation...";
    
    preparerCafe(function(leCafe) {
        statut.innerText = leCafe; 
    });
});
