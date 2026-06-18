export const html = `
    <div class="page">
        <h1>Page d'Accueil</h1>
        <p>Bonjour</p>
    </div>
`;

export function afterRender() {
    console.log("afterRender de l'Accueil exécuté !");
    document.body.style.backgroundColor = "#e0f2fe"; 
}
