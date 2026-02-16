//  PARTIE 4 : ASYNC / AWAIT
async function afficherProduits() {

    try {

        const produits = await getProduitsPromise();
        console.log("Produits (Async/Await) :", produits);

    } catch (error) {

        console.log("Erreur (Async/Await) :", error);

    }

}

afficherProduits();
console.log("Fin du programme");