const button = document.querySelector("bouton");
const FlagChange = document.getElementsByClassName("Drapeau");

function LanguageChange(event){
    const lang = event.target.id;
    const page = window.location.href;
    if(lang === "Fr"){
        if (page.includes("homeang.html")){
            window.location.href="homefr.html";
        }
        else if (page.includes("resultatsang.html")){
            window.location.href="resultatsfr.html";
        }
    }
    else if(lang === "UK"){
        if (page.includes("homefr.html")){
            window.location.href="homeang.html";
        }
        else if (page.includes("resultatsfr.html")){
            window.location.href="resultatsang.html";
        }
    }
}

async function generateClassement(event){
    //pour l'instant on fetch en local
    try{
        const demande = await fetch("http://localhost:3000", {method: "GET"});
        const result = await demande.json();
    }catch(error){
        console.error(error);
    }
}