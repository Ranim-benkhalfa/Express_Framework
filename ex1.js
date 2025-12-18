const express =require("express");
const app =express();
const loggerMiddleware =(req,res,next)=>{
    const now =new Date();
    const date=now.toLocaleDateString();
    const time=now.toLocaleTimeString();
    console.log(`[${date}${time}]${req.method} ${req.path}${req.parent}`);
    next()

};
app.use('/execice1',loggerMiddleware);
app.get("/",(req,res)=>{
    res.send("exercice1!");

});
app.get("/exercice1",(req,res)=> {
    res.send("une deuxieme api");
});
app.listen(3000,()=>{
    console.log("serveur demarre sur le port 3000");
});
