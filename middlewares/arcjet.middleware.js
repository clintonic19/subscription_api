import aj from "../config-files/arcjet.js";

export const arcjetMiddleware = async (req, res, next) => {
    try {
       
        // Bypass Arcjet checks in development
        if (process.env.NODE_ENV === "development") {
            return next();
        }

        const decision = await aj.protect(req, { requested: 1});


        // If the request is blocked by Arcjet
        if(decision.isDenied()){
            // Check if the reason is rate limiting
            if(decision.reason.isRateLimit()) return res.status(429).json({ status: false, message: "Too Many Requests - Rate limit exceeded" });
            if(decision.reason.isBot()) return res.status(403).json({ status: false, message: "Forbidden - Bot traffic detected" });
            
            // if(result.reason.isRateLimit()){
            //     return res.status(429).json({ 
            //         status: false,
            //         message: "Too Many Requests - Rate limit exceeded",
            //         error: `Rate limit exceeded `
            //     });
            // }

                return res.status(403).json({ error: "Access Denied by Arcjet" });
            }

            // if(result.reason.isBot()){
            //         return res.status(403).json({ 
            //             status: false,
            //             message: "Forbidden - Bot traffic detected",
            //             error: `Bot traffic detected ${result.reason.getDetails()}`
            //         });             
            
            // }
            next();     

    } catch (error) {
        console.error("Arcjet middleware error:", error.message);
        
        res.status(500).json({ 
            status: false,
            message: "Arcjet Internal Server Error" ,
            error: error.message
        });
        next(error); 
    }
};

// export default arcjetMiddleware;