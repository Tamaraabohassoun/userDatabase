const User=require("../models/User");
class UsersController{
    getAll=async(req,res)=>{
        const users=await User.find()
        res.status(200).json(users)
    }

    pagination=async(req,res)=>{
        const page=req._page;
        const limit=req._limit;
        
        const total=await User.countDocuments();
        const pages=Math.ceil(total/limit);
        const next=page<pages;
        const prev=page>1;
        const users=await User.find()
        .skip((page-1)*limit)
        .limit(limit)

        res.status(200).json({
            total,
            count:users.length,
            pages,
            page,
            next,
            prev,
            users
        })
    }
    searchByName=async(req,res)=>{
        const name= req.query.name;
        console.log(name);
        console.log(typeof name);
        const user=await User.find({name})
        if(!user){
            return res.status(404).json("This Name Not Found")
        }
        res.status(200).json(user)

    }

    getUserById=async(req,res)=>{
        const id=req.params.id;
        const user=await User.findById(id);
        if(!user){
            return res.status(404).json("Not Found")
        }
        res.status(200).json(user)
    }

    create=async(req,res)=>{
        const {name,age,address,phone,skills}=req.body;
        const createUser=await User.create({name,age,address,phone,skills});
        res.status(201).json(createUser);
    }

    update=async(req,res)=>{
        const {name,age,address,phone,skills}=req.body;
        const id=req.params.id;
        const user=await User.findById(id);
        if(!user){
            return res.status(404).json("Not Found User")
        }
        const updateUser=await User.findByIdAndUpdate(id,{name,age,address,phone,skills},{new:true});
        res.status(200).json(updateUser)
    }

    remove=async(req,res)=>{
        const id=req.params.id;
        const user=await User.findById(id);
        if(!user){
            return res.status(404).json("Not Found")
        }
        await User.findOneAndDelete(id)
        res.status(200).json("Deleted")
    }
}

module.exports=new UsersController()