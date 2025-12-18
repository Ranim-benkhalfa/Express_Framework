
const express=require('express');
const app=express()
const PORT=3000
app.use(express.json())
//-----------------------DATA------------------------
const userRouteur=require("./Routes/userRoutes");
app.use(userRouteur);
//---------------------Ecoute du serveur----------------------
app.listen(PORT,()=>{
    console.log(`Serveur sur le port ${PORT}`)
})
