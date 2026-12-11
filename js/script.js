// les boites de dialogue
// alert("Bonjour, bienvenue sur mon site web !");

// let result = confirm("Êtes-vous sûr de vouloir continuer ?");
// console.log(result);
// truthy and falsy values javascript
// truthy values: true, 1, "hello" => vrai
// falsy values: false, 0, "", null, undefined => faux
/*
if (confirm("Êtes-vous sûr de vouloir continuer ?")) {
    console.log("L'utilisateur a cliqué sur OK");
} else {
    console.log("L'utilisateur a cliqué sur Annuler");
}
*/

// prompt("Quel est votre nom ?");
// let userName = prompt("Quel est votre nom ?");
// console.log(userName);

// les variables et constantes
let age = 25;
const PI = 3.14;

// les types de données
// les types primitifs: string, number, boolean, null, undefined
let isStudent = true; // boolean ture / false
let name = "Yassine"; // string
let name2 = 'Yassine'; // string
let name3 = `Yassine`; // string
let age2 = 25; // number
let price = 19.99; // number
let test = null; // null type : object
let test2; // undefined type : undefined

// les types de données complexes: object, array, function
// array = tableau : liste de valeurs
let fruits = ["pomme", "banane", "orange"]; // array
// indice c'est quoi ? c'est la position de l'élément dans le tableau
// l'indice commence à 0
console.log(fruits[0]); // pomme
fruits[0] = "kiwi"; // modifier la valeur de l'élément à l'indice 0
console.log(fruits[0]); // kiwi
console.log(fruits[1]); // banane
console.log(fruits[2]); // orange

fruits.push("fraise"); // ajouter un élément à la fin du tableau
console.log(fruits); // ["kiwi", "banane", "orange", "fraise"]
// fruits.length => 4
console.log(fruits.length); // 4

//fruits.pop(); // supprimer le dernier élément du tableau
fruits.pop();
console.log(fruits); // ["kiwi", "banane", "orange"]
// typage dynamique ou statique ?
// le langage javascript est un langage faiblement typé = type dynamique
let nom = "Yassine"; // string

// les boucles : for, while, do while, forEach

// for
for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}

// for ...of
for (let fruit of fruits) {
    console.log(fruit);
}

// for ...in
for (let index in fruits) {
    console.log(fruits[index]);
}

// while
let i = 0;
while (i < fruits.length) {
    console.log(fruits[i]);
    i++;
}

// c'est quoi la différence entre while et do while ?
// while => on teste la condition avant d'exécuter le code 
// do while => on exécute le code au moins une fois avant de tester la condition
// do while
let c = 0;
do {
    console.log(fruits[c]);
    c++;
} while (c < fruits.length);

// forEach
// javascript est un langage de script orienté objet, basé sur la norme ECMAScript, qui est un standard pour les langages de script. Il est utilisé pour créer des applications web interactives et dynamiques. Il est également utilisé pour le développement côté serveur avec Node.js.
// ES6 (ECMAScript version 6)  est une version majeure de la norme ECMAScript qui a introduit de nombreuses fonctionnalités modernes dans le langage JavaScript, telles que les classes, les modules, les fonctions fléchées, les promesses, les générateurs, etc. ES6 a été publié en 2015 et est largement pris en charge par les navigateurs modernes.
fruits.forEach(function(item) {
    console.log(item);
});


// les fonctions (procédure ou fonction)
// définition d'une procédure : déclaration d'une procédure
function sayHello(name) {
    event.preventDefault();
    alert("Bonjour " + name);
    console.log("Bonjour " + name);
}

// appel d'une procédure
// sayHello("Yassine");

// définition d'une fonction : déclaration d'une fonction
function somme(a, b) {

    return a + b;
}

// appel d'une fonction
let result = somme(5, 10);
console.log(result); // 15

if(somme(5, 10) > 10) {
    console.log("La somme est supérieure à 10");
} else {
    console.log("La somme est inférieure ou égale à 10");
}


// DOM (Document Object Model) : c'est une interface de programmation qui permet de manipuler les éléments d'une page web. Le DOM est une représentation en mémoire de la structure HTML d'une page web. Il permet de modifier le contenu, la structure et le style d'une page web en utilisant JavaScript.
// document.getElementById() : permet de récupérer un élément par son id

function handleSubmit(e) {
    e.preventDefault();
    let q = document.getElementById("q");

    let input = document.getElementById("q").value;

    // modifier le style de l'élément input avec l'id "q"
    // q.style.border = "2px solid green";
    // q.style.borderRadius = "5px";

    // ajouter une classe à l'élément input avec l'id "q"
    // if(input.length > 3) {
    //     q.classList.add("valid");
    //     q.classList.remove("invalid");
    // } else {
    //     q.classList.add("invalid");
    //     q.classList.remove("valid");
    // }

    q.classList.toggle("valid", input.length > 3);
    q.classList.toggle("invalid", input.length <= 3);

    // console.log(q.value); // valeur de l'élément input avec l'id "q"
}

// addEventListener : permet d'ajouter un écouteur d'événement à un élément

let btn_valider = document.getElementById("btn_valider");
btn_valider.addEventListener("click", function() {
    console.log("Le bouton a été cliqué");
});

// key enter : permet de détecter la touche appuyée sur le clavier
let input = document.getElementById("q");
input.addEventListener("keypress", function(e) {
    if(e.key === "Enter") {
        console.log("La touche Enter a été appuyée");
    }
});

// mlti event listener : permet d'ajouter plusieurs écouteurs d'événements à un élément
let input2 = document.getElementById("q");
input2.addEventListener("focus", function() {});
input2.addEventListener("blur", function() {});

// DOM
// document.getElementById() : permet de récupérer un élément par son id
// document.getElementsByClassName() : permet de récupérer tous les éléments par leur classe
// document.getElementsByTagName() : permet de récupérer tous les éléments par leur nom de balise
// document.querySelector() : permet de récupérer un élément par son sélecteur CSS
// document.querySelectorAll() : permet de récupérer tous les éléments par leur sélecteur CSS

let input = document.querySelector("input");
let inputs = document.querySelectorAll("input");
