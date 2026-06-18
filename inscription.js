export const html = `
     <div class="page">
       <input type="text" placeholder="votre nom">
       <input type="text" placeholder="votre prénom">
        <input type="text" placeholder="votre adress"></input>
    </div>
`;

export function afterRender() {
    console.log("afterRender de l'Inscription exécuté !");
    document.body.style.backgroundColor = "#06df8f"; 
}
