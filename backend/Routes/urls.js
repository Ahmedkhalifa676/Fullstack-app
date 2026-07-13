const express = require("express");
const router = express.Router();
const {gethome , getall , getone , postone , patchone , deleteone } = require("./controller")


router.get("/home" , gethome );
router.get("/stds" , getall );
router.get("/stds/:id" , getone );
router.post("/stds" , postone );
router.patch("/stds/:id" , patchone );
router.delete("/stds/:id" ,  deleteone);


module.exports=router;

