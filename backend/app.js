import dotenv from "dotenv";
import express from "express";
import querystring from "querystring";

const a = dotenv.config({path : "./config.env"});
const app = express();
app.use(express.static("frontend"));
const redirect_uri = 'http://127.0.0.1:3000/affichage-profile';
//récupération des du token
const clientId = process.env.SPOTIFY_CLIENT_ID;

// à modifier pour que le serveur ait le token automatiquement
app.get("/authentification", async (req,res) =>{
    res.redirect("https://accounts.spotify.com/authorize?" + querystring.stringify({
        response_type :'code',
        client_id : clientId,
        scope : "user-read-recently-played",
        redirect_uri : redirect_uri
    }));
    console.log(client_id);
});


app.get("/affichage-profile", async (req, res) => {
    //extraction des données spotify
    var code = req.query.code || null;
    var state = req.query.state || null;

  if (state === null || state !== storedState) {
    res.redirect('/#' +
      querystring.stringify({
        error: 'state_mismatch'
      }));
  } else {
    var authOptions = {
      url: 'https://accounts.spotify.com/api/token',
      form: {
        code: code,
        redirect_uri: redirect_uri,
        grant_type: 'authorization_code'
      },
      headers: {
        'content-type': 'application/x-www-form-urlencoded',
        'Authorization': 'Basic ' + (new Buffer.from(client_id + ':' + client_secret).toString('base64'))
      },
      json: true
    };
  }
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