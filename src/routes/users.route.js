const express=require("express");
const router=express.Router();
const id=require("../middlewares/id");
const asyncHandler=require("../utils/asyncHandler");
const page=require("../middlewares/page");
const usersController=require("../controllers/users.controller")

router.get("/",asyncHandler(usersController.getAll))

router.get("/search",asyncHandler(usersController.searchByName))

router.get("/pagination",[page],asyncHandler(usersController.pagination))

router.get("/:id",[id],asyncHandler(usersController.getUserById))

router.post("/",asyncHandler(usersController.create))

router.put("/:id",[id,asyncHandler(usersController.update)])

router.delete("/:id",[id],asyncHandler(usersController.remove))

module.exports=router