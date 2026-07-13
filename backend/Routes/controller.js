const fs=require("fs");
// في أعلى الملف خالص
const Patient = require("./Models/Patient");


const gethome = (req,res)=>{
 res.send(`<h1>welcome in home page</h1>`)

}
const getall = (req,res)=>{
    const data=fs.readFileSync("./data.json");
    const arr=JSON.parse(data);
res.status(200).json(arr);

}
const getone = (req,res)=>{
    const data=fs.readFileSync("./data.json");
    const arr=JSON.parse(data);
    const ido= +req.params.id;
    if(!ido){
        res.status(404).send("not founded")
    }else{
        const std = arr.find(b=> b.id===ido);
res.json(std);
    }
    


}
const postone = (req,res)=>{
    const data=fs.readFileSync("./data.json");
    const arr=JSON.parse(data);


}
const patchone = (req,res)=>{
    const data=fs.readFileSync("./data.json");
    const arr=JSON.parse(data);

}
const deleteone = (req,res)=>{
    const data=fs.readFileSync("./data.json");
    const arr=JSON.parse(data);


}











module.exports={gethome , getall , getone , postone , patchone , deleteone};