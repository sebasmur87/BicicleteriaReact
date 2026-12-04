const rateLimit = require('express-rate-limit');

const recuperacionLimiter = rateLimit({
    windowMs: 15 * 50 * 1000,
    max:5,
    message: {
        mensaje:'Demasiadas solicitudes, intenta mas tarde'
    }
})
module.exports = recuperacionLimiter;