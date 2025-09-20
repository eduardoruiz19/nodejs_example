const db = require('../../DB/mysql')

const TABLA = 'clientes'


module.exports = function (dbInyectada) {
    let db = dbInyectada;

    if (!db) {
        db.require('../../DB/mysql')
    }
    function todos() {
        return db.todos(TABLA);
    }

    function uno(id) {
        return db.uno(TABLA, id);
    }

    function eliminar(body) {
        return db.eliminar(TABLA, body);
    }

    function agregar(data) {
        console.log({ data });
        return db.agregar(TABLA, data);
    }

    return {
        todos,
        uno,
        eliminar,
        agregar,

    }

}