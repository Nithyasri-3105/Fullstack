const ratelimit=require("express-rate-limit");
const limiter=ratelimit({
    windowMs:15*60*1000,
    limit:100,
    message:{
        success:false,
        message:"to many requests try after some time"
    },
    standardHeaders:"draft-8",
    legacyHeaders:false
})

module.exports=limiter;