const db = require('../../DB/mysql')
const auth = require('../auth');
const TABLA = 'usuarios'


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

    async function agregar(data) {
        console.log('agregar', { data });
        const usuario = {
            id: data.id,
            nombre: data.nombre,
            usuario: data.usuario,
            activo: data.activo
        }
        if (data.id === 0) {
            const respuesta = await db.insertarUsuario(TABLA, usuario);
            console.log('respuesta Insertarusuario', { respuesta });
            let respuesta2;
            if (data.usuario || data.password) {
                respuesta2 = await auth.agregarPassword({
                    id: respuesta.insertId,
                    usuario: data.usuario,
                    password: data.password,
                })
            }
            return respuesta2;

        } else {
            const respuesta = await db.actualizar(TABLA, usuario);
            console.log('respuesta actualizaUsuario', { respuesta });
            let respuesta2;
            if (data.usuario || data.password) {
                respuesta2 = await auth.agregar({
                    id: data.id,
                    usuario: data.usuario,
                    password: data.password,
                })
            }
            return respuesta2;

        }

    }

    return {
        todos,
        uno,
        eliminar,
        agregar,

    }

}