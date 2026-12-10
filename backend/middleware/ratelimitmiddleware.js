const ratelimit=require("express-rate-limit");
const limiter=ratelimit({
    windowMs:20*60*1000,
    limit:200,
    message:{
        success:false,
        message:"to many requests try after some time"
    },
    standardHeaders:"draft-8",
    legacyHeaders:false
})

module.exports=limiter;