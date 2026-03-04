const auth = (req,res,next) =>{
    const token = req.headers['authorisation']

    if(!token){
        return res.status(401).json({message:"NO token provided"})
    }

    if(token !== 'Alu'){
        return res.status(403).json({message:"Invalid token"})
    }


    next()


}

module.exports = auth