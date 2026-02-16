//Partie 3 : Utilisation des Promises
function getProduitsPromise() {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            const produits = [
                { id: 1, nom: "PC Portable", prix: 9000 },
                { id: 2, nom: "Souris", prix: 150 },
                { id: 3, nom: "Clavier", prix: 300 }
            ];

            if (Math.random() > 0.5) {
                resolve(produits);
            } else {
                reject("Erreur serveur");
            }

        }, 2000);

    });

}

getProduitsPromise()
    .then(data => console.log("Produits (Promise) :", data))
    .catch(error => console.log("Erreur (Promise) :", error));
