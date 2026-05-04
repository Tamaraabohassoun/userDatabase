const page=(req,res,next)=>{
    const page= +req.query.page;
    const limit= +process.env.LIMIT;

    req._page=page;

    req._limit=limit;

    next()
}

module.exports=page