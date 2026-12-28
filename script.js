
let tableau1 = [3, 1, 7, 9];
let tableau2 = [2, 4, 1, 9, 3];

let somme = 0;

// Parcourir le premier tableau
for (let i = 0; i < tableau1.length; i++) {

    if (!tableau2.includes(tableau1[i])) {
        somme += tableau1[i];
    }

}

// Parcourir le deuxième tableau
for (let j = 0; j < tableau2.length; j++) {

    if (!tableau1.includes(tableau2[j])) {
        somme += tableau2[j];
    }

}

// Afficher le résultat
console.log("La somme des éléments distincts est : " + somme);



// Fonction qui calcule le produit scalaire
function dot_product(v1, v2) {
    let ps = 0;

    for (let i = 0; i < v1.length; i++) {
        ps = ps + (v1[i] * v2[i]);
    }

    return ps;
}

// Nombre de paires de vecteurs
let n = 3;

// Définition des vecteurs
let paires = [
    [[2, 3], [3, -2]],
    [[1, 2], [2, 1]],
    [[2, 4], [4, -2]]
];

// Parcourir les paires
for (let i = 0; i < n; i++) {

    let v1 = paires[i][0];
    let v2 = paires[i][1];

    // Calcul du produit scalaire
    let resultat = dot_product(v1, v2);

    // Vérifier l'orthogonalité
    if (resultat === 0) {
        console.log("Paire " + (i + 1) + " : vecteurs orthogonaux");
    } else {
        console.log("Paire " + (i + 1) + " : vecteurs non orthogonaux");
    }

    console.log("Produit scalaire : " + resultat);
}
