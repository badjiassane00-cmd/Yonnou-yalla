export const html = `
    <div class="page">
        <h1>Mon Profil</h1>
        <p>Bonjour.</p>
    </div>
`;

export function afterRender() {
    console.log("afterRender du Profil exécuté !");
    document.body.style.backgroundColor = "#fef2f2"; 
}
