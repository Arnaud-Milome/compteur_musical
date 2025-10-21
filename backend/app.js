import express from "express";
const app = express();

app.use(express.static("frontend"));

//récupération des du token
const clientId = process.env.SPOTIFY_CLIENT_ID;
// à modifier pour que le serveur ait le token automatiquement
code = undefined;

if (!code) {
    redirectToAuthCodeFlow(clientId);
} else {
    const accessToken = await getAccessToken(clientId, code);
    const profile = await fetchProfile(accessToken);
    populateUI(profile);
}


app.get("/affichage-profile", async (req, res) => {
    //extraction des données spotify
    try{
        const repSpotify = await fetch("https://api.spotify.com/v1/me/player/recently-played/items/track");
        const dataSpotify = await repSpotify.json();
        res.json(dataSpotify);
    }catch(error){
        console.error(error);
        res.status(500).send("Erreur Serveur");
    }
    
    //redirection provisoire avant de passer côté serveur
    res.redirect("file:///C:/Projet%20Perso/compteur_musical/frontend/resultats.html");
});

app.listen(3000, () => {
    console.log("Serveur démarré sur http://localhost:3000")
})