import dotenv from "dotenv";
import express from "express";
import querystring from "querystring";

//va lire le fichier .env
const a = dotenv.config({path : "./config.env"});
const app = express();
app.use(express.static("frontend"));
const redirect_uri = 'http://127.0.0.1:3000/affichage-profile';
//récupération des du token
const clientId = process.env.SPOTIFY_CLIENT_ID;
const client_secret = process.env.SPOTIFY_CLIENT_SECRET;
const state = "abcdefg";

// à modifier pour que le serveur ait le token automatiquement
app.get("/authentification", async (req,res) =>{
    res.redirect("https://accounts.spotify.com/authorize?" + querystring.stringify({
        response_type :'code',
        client_id : clientId,
        scope : "user-read-recently-played",
        redirect_uri : redirect_uri,
        state : state
    }));
    console.log(client_id);
});


app.get("/affichage-profile", async (req, res) => {
  //extraction des données spotify
  var code = req.query.code || null;
  var state = req.query.state || null;
  if (state === null) {
    res.redirect('/#' +
      querystring.stringify({
        error: 'state_mismatch'
      }));
  } else {
    //va chercher le token
    const token = await fetch('https://accounts.spotify.com/api/token',{method : "POST",
      headers: {
        'content-type': 'application/x-www-form-urlencoded',
        'Authorization': 'Basic ' + (new Buffer.from(clientId + ':' + client_secret).toString('base64'))
      },
      body: new URLSearchParams ({
        code: code,
        redirect_uri: redirect_uri,
        grant_type: 'authorization_code'
      }),
      json: true
    });
    // on récupère le json afin de pouvoir lire la réponse
    const pont = await token.json()
    const acces = pont.access_token;
    console.log(acces);
    //utilisation du token 
    const repSpotify = await fetch("https://api.spotify.com/v1/me/player/recently-played", {
      headers : {"Authorization": `Bearer ${acces}`}
    });
    console.log(repSpotify);
    const dataSpotify = await repSpotify.json();
    res.json(dataSpotify);
  }    
    //redirection provisoire avant de passer côté serveur
    //res.redirect("file:///C:/Projet%20Perso/compteur_musical/frontend/resultats.html");
});

app.listen(3000, () => {
    console.log("Serveur démarré sur http://localhost:3000")
})