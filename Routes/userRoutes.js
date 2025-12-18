
const express=require('express');
const routeur=express.Router();
routeur.get("/",(req,res)=>
{ res.status(200).send("merci");

})

const users=[];
//--------------------Get------------------
routeur.get('/hello',(req,res)=>{
    res.send("Hello ISGB");
})
routeur.get('/',(req,res)=>{
res.send("Merci Nodemon ")
})

routeur.get('/users',(req,res)=>{
    if(users.length==0)
    {
        res.status(404).send('Aucun users n est trouve');
        return;
    }
    res.status(200).send(users)

})
//------------------------POST---------------------------------
let nextusersid=0;
routeur.post("/users/add",(req,res)=>{
    const newuser={
        id:nextusersid ++,
        ...req.body
    }
    users.push(newuser);
    res.status(200).send("Ajout avec succes");
})
//-------------------delete---------------------
routeur.delete("/users/:idu", (req, res) => {
    const id = parseInt(req.params.idu); // convert string → number

    const index = users.findIndex(u => u.id === id);

    if (index === -1) {
        return res.status(400).send("id of user not found");
    }

    users.splice(index, 1);

    res.status(200).send("user deleted with success");
});
//--------------put-------------------------
routeur.put("/users/update/:idu", (req, res) => {
    const { idu } = req.params;  
    const UserIindex = users.findIndex((u) => u.id == idu);
    if (UserIindex === -1)
        return res.status(400).send("user not found");
    
    users[UserIindex] = {
        ...users[UserIindex],
        ...req.body
    };
    
    res.status(200).send("maj with succes");
});
//-------patch---------------
routeur.patch("/users/update/:idu", (req, res) => {
    const { idu } = req.params;  
    const UserIindex = users.findIndex((u) => u.id == idu);
    if (UserIindex === -1)
        return res.status(400).send("user not found");
    
    users[UserIindex] = {
        ...users[UserIindex],
        ...req.body
    };
    
    res.status(200).send("maj with succes");
});
    
    


module.exports=routeur;