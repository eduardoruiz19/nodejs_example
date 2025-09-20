const config = require('../config')
const error = require('../middleware/errors')

const jwt = require('jsonwebtoken')
const secret = config.jwt.secret;
function asignarToken(data) {
    //token
    return jwt.sign(data, secret, { expiresIn: '1h' });

}

function verificarToken(token) {
    return jwt.verify(token, secret);
}

const chequearToken = {
    confirmarToken: function (req) {
        const decodificado = decodificarCabecera(req);
    }
}

function decodificarCabecera(req) {
    const autorizacion = req.headers.authorization || '';
    const token = obtenerToken(autorizacion);
    const decodificado = verificarToken(token);
    req.user = decodificado;
    return decodificado;
}

function obtenerToken(autorizacion) {
    if (!autorizacion) {
        throw error('No viene token', 401);
    }
    if (autorizacion.indexOf('Bearer') === -1) {
        throw error('Formato Invalido', 401);
    }
    let token = autorizacion.replace('Bearer ', '')
    return token;
}

module.exports = {
    asignarToken,
    chequearToken
}
