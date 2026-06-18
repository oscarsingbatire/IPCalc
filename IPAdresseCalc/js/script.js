/* Fonction de mode sombre*/
function toggleDarkMode(){
    document.body.classList.toggle("dark");
    localStorage.setItem("theme", document.body.classList.contains("dark")
    );
}
/* Fonction de sauvegarde de l'historique*/
function saveHistory(text){
    let history = JSON.parse(localStorage.getItem("history")) || [];
    history.unshift(text);
    localStorage.setItem("history", JSON.stringify(history));
    showHistory();
}
/* Fonction d'affichage de l'historique*/
function showHistory(){
    let history = JSON.parse( localStorage.getItem("history")) || [];
    let content = "";
    history.forEach(item => {
        content += `<p>${item}</p>`;
    });
    document.getElementById("history").innerHTML = content;
}
/* Fonction d'effacer l'historique*/
function clearHistory(){
    localStorage.removeItem("history");
    showHistory();
}
/*VALIDATION IPv4*/
function isValidIPv4(ip){
    let regex = /^(25[0-5]|2[0-4][0-9]|1?[0-9]{1,2})(\.(25[0-5]|2[0-4][0-9]|1?[0-9]{1,2})){3}$/;
    return regex.test(ip);
}

/*  VERIFICATION DE CLASSE IP */
function detectClass(){
    let ip = document.getElementById( "classIpInput").value.trim();
    if(!isValidIPv4(ip)){
        document.getElementById( "classResult").innerHTML = "Adresse IPv4 invalide";
        return;
    }
    let firstOctet = parseInt( ip.split(".")[0]);
    let classe = "";
    let masque = "";
    let hote = "";
    let reseau = "";
    if(firstOctet >=1 && firstOctet <=126){
        classe = "Classe A";
        masque = "255.0.0.0";
        reseau = "126";
        hote = "16 777 214";
    }
    else if(firstOctet >=128 && firstOctet <=191){
        classe = "Classe B";
        masque = "255.255.0.0";
        reseau = "16 384";
        hote = "65 534";
    }
    else if(firstOctet >=192 && firstOctet <=223){
        classe = "Classe C";
        masque = "255.255.255.0";
        reseau = "2 097 152";
        hote = "254";
    }
    else if(firstOctet >=224 && firstOctet <=239){
        classe = "Classe D";
        masque = "Multicast";
        reseau = "-";
        hote = "-";
    }
    else{
        classe = "Classe E";
        masque = "Réservée";
        reseau = "-";
        hote = "-";
    }
    document.getElementById( "classResult").innerHTML =
    `
    <b>Adresse :</b> ${ip}<br>
    <b>Classe :</b> ${classe}<br>
    <b>Masque :</b> ${masque}<br>
    <b>Nombre réseaux :</b> ${reseau}<br>
    <b>Nombre hôtes :</b> ${hote}
    `;
/*Sauvegarde de l'action dans history */
    saveHistory( "Classe IP : " + ip);
}

/* Conversion DECIMAL -> BINAIRE*/

function convertBinary(){
    let number = parseInt( document.getElementById("decimalInput").value);
    /*Condition pour vérifier si la valeur entrée n'est pas dans l'intervalle donnée*/
    if( isNaN(number) || number < 0 || number > 255){
        document.getElementById( "binaryResult").innerHTML = "Nombre invalide";
        return;
    }
    let binary = number.toString(2).padStart(8,"0");
    document.getElementById( "binaryResult").innerHTML =`<b>Décimal :</b> ${number}<br><b>Binaire :</b> ${binary}`;
    /*Sauvegarde de l'action dans history */
    saveHistory(
        `${number} -> ${binary}`
    );
}
/* Conversion BINAIRE -> DECIMAL */
function binaryToDecimal(){
    let binary =document.getElementById( "binaryToDecimalInput").value.trim();
    if(!/^[01]+$/.test(binary)){
        document.getElementById("binaryToDecimalResult").innerHTML = "Binaire invalide";
        return;
    }
    let decimal = parseInt(binary,2); 
    document.getElementById( "binaryToDecimalResult" ).innerHTML =`<b>Binaire :</b> ${binary}<br><b>Décimal :</b> ${decimal}`;
}
/*Conversion IP -> BINAIRE */
function convertIP(){
    let ip = document.getElementById( "ipBinaryInput").value.trim();
    if(!isValidIPv4(ip)){
        document.getElementById("result").innerHTML = "Adresse IPv4 invalide";
        return;
    }
    let octets = ip.split(".");
    let result = [];
    octets.forEach(item => {
        result.push(parseInt(item).toString(2).padStart(8,"0"));
    });
    document.getElementById("result").innerHTML =
    `<b>IP :</b> ${ip}<br><b>Binaire :</b>${result.join(".")}`;
}
/* Conversion BINAIRE -> IP */
function binaryToIP(){
    let binary = document.getElementById("binaryIPInput").value.trim();
    let parts = binary.split(".");
    /*Condition pour afficher un message d'erreur si la taille séparée par les points est differentes de 4 */
    if(parts.length !== 4){
        document.getElementById("binaryIPResult").innerHTML ="Format invalide";
        return;
    }
    let ip = [];
    for(let i=0;i<4;i++){
        if(!/^[01]{8}$/.test(parts[i])){
            document.getElementById("binaryIPResult").innerHTML ="Binaire invalide";
            return;
        }
        ip.push(parseInt(parts[i],2));
    }
    document.getElementById("binaryIPResult").innerHTML =`<b>IP :</b>${ip.join(".")}`;
}

/* CALCUL RESEAU*/

function calculateNetwork(){
    let ip = document.getElementById("networkIP").value.trim();
    let cidr = parseInt(document.getElementById("cidr").value);
    if(!isValidIPv4(ip)){
        document.getElementById("networkResult").innerHTML = "Adresse invalide";
        return;
    }
    if(isNaN(cidr) || cidr < 0 || cidr > 32
    ){
        document.getElementById("networkResult").innerHTML = "CIDR invalide";
        return;
    }
    let parts = ip.split(".").map(Number);
    let ipInt = ((parts[0]<<24)>>>0) + ((parts[1]<<16)>>>0) + ((parts[2]<<8)>>>0) + parts[3];
    let mask = cidr === 0 ? 0 : (~0 << (32-cidr)) >>> 0;
    let network = ipInt & mask;
    let broadcast = network | (~mask >>> 0);

    function toIP(num){
        return [(num>>>24)&255,(num>>>16)&255,(num>>>8)&255,num&255].join(".");
    }
    let hosts = cidr === 32 ? 1 : Math.pow(2,32-cidr) - 2;
    document.getElementById("networkResult").innerHTML =`<b>
    Adresse réseau :</b>${toIP(network)}<br>
    <b>Broadcast :</b>${toIP(broadcast)}<br>
    <b>Premier hôte :</b>${toIP(network+1)}<br>
    <b>Dernier hôte :</b>${toIP(broadcast-1)}<br>
    <b>Nombre d'hôtes :</b>${hosts}<br>
    <b>CIDR :</b>/${cidr}`;

    saveHistory(
        `${ip}/${cidr}`
    );

}

/* SUBNETTING SIMPLE*/

function calculateSubnet(){
    let ip = document.getElementById("subnetIP").value;
    let cidr = document.getElementById("subnetCIDR").value;
    let nbr = document.getElementById("subnetNumber").value;
    document.getElementById("subnetResult").innerHTML =`
    <strong>Réseau :</strong> ${ip}/${cidr}<br>
    <strong>Nombre demandé :</strong> :${nbr}<br>Fonction avancée disponible dans IPCalc Pro V2 a venir 😊.
    `;
}

/* Fonction pour l'Exporter en PDF (chargement)*/
window.onload = function (){
    /**Appellle de la fonction d'affichage de l'history*/
    showHistory();
    if(localStorage.getItem("theme") === "true"){
        document.body.classList.add( "dark");
    }
}