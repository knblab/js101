
let btn_valider = document.querySelector("#btn_valider");

// Regex for email validation
// ^ : commence par
// $ : se termine par
// [] : caractères autorisés
// [^] : caractères interdits
// + : un ou plusieurs caractères
// * : zéro ou plusieurs caractères
// ? : zéro ou un caractère
// {n,m} : entre n et m caractères
// \. : caractère spécial pour le point
// . : n'importe quel caractère sauf le saut de ligne
// [.] : le point est autorisé
// \d : chiffre
// \D : non chiffre
// \w : caractère alphanumérique
// \W : caractère non alphanumérique
// \s : espace
// \S : non espace
// | : ou
// / : délimiteur de regex (pattern)
// exemple :  ^[a-zA-Z0-9]{1,5} 
// email_error.style.display = "none";
let email = document.querySelector("#email");
email.addEventListener("keypress", function () {
    // input = "azertyu1212@"
    // exemple  : /^ab+$/  "ab" "abbb" "abbbbb" 
    let email_error = document.querySelector("#email_error");

    let regex = /^[a-zA-Z0-9]{3,20}@[a-zA-Z0-9]+\.[a-zA-Z]{2,4}$/;
    if (regex.test(email.value)) {
        // alert("Valid email address");
        email_error.style.display = "none";
    } else {
        // alert("Invalid email address");
        email_error.style.display = "block";
    }
});