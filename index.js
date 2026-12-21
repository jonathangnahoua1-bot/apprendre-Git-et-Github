let phrase = "Bonjour Jonathan.";

let longueur = 0;
 let mots = 1;
 let voyelles = 0;
let i = 0;

 while (i < phrase.length) {

    longueur++;


 
 if (phrase[i] === " ") {
     mots++;
}

    

   switch (phrase[i].toLowerCase()) {
     case "a":
     case "e":
    case "i":     case "o":
    case "u":
    case "y":
        voyelles++;
         break;
 }

 i++;

 }
 console.log("Nombre de caractères : " + longueur);
 console.log("Nombre de mots : " + mots);
 console.log("Nombre de voyelles : " + voyelles);


