const express =require("express");
const app =express();

app.use(express.json());

const validateUserFields=(req,res,next)=>{
    const {username, password }=req.body;


    if (!username || !password ){
        return res.status(400).send('error : les champs "username" et "password" sont requis.') ;
        
    } 
    next ();

};

app.post('/login',validateUserFields,(req,res)=>{
    res.send('connexion reussie!');
});

app.listen(3000,()=>{
    console.log("serveur demarre sur le port 3000");
});
