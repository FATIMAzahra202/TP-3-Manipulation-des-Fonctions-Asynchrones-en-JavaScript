//Partie 2 : Utilisation des Callbacks
// Question 3
function getProduits(callback) {
    setTimeout(() => {

        const produits = [
            { id: 1, nom: "PC Portable", prix: 9000 },
            { id: 2, nom: "Souris", prix: 150 },
            { id: 3, nom: "Clavier", prix: 300 }
        ];

        callback(produits);

    }, 2000);
}

// Question 4
getProduits(function(data) {
    console.log("Produits reçus :");
    console.log(data);
});
