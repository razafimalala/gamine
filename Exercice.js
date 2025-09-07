function verifierAge(){
    const age= parseInt(document.getElementById("age").value);
    const message= age<18?"vous etes mineur.":"vous etes majeur.";
    document.getElementById("resultatAge").innerHTML=message;
}
function verifierParite(){
    const nombre= parseInt(document.getElementById("nombre").value);
    const message=(nombre % 2===0)?"le nombre est pair.":"le nombre est impair.";
    document.getElementById("resultatParite").innerText=message;
}
function afficherMois(){
    const mois = parseInt(document.getElementById("Mois").value);
    
    const nomsMois = ["janvier","février","mars","avril","mai","juin","juillet","aout","septembre","octobre","novembre","decembre"];
    const message = (mois >= 1 && Mois <= 12)?
    nomsMois[mois - 1 ] : "Numéro invalide.";
    document.getElementById("resultatMois").innerHTML= message;

}