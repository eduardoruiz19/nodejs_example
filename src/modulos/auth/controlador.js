const db = require('../../DB/mysql')
const bcrypt = require('bcrypt');
const auth = require('../../auth');
const TABLA = 'auth';


module.exports = function (dbInyectada) {
    let db = dbInyectada;

    if (!db) {
        db.require('../../DB/mysql')
    }

    async function login(usuario, password) {
        const data = await db.query(TABLA, { usuario: usuario });
        console.log('password ingresa:', { password });
        //console.log({ data });
        let pasbd = data[0].password;
        let fila = data[0];
        //console.log({ fila });

        //let pasbd = fila.password;
        //pasbd = "$2b$05$hHvwHbUD6oHCBE7oOoPxWuTJtLsMucLWqhAIC69Xyp4tehsa9FBnK"
        //console.log('password BD:', { pasbd });
        return bcrypt.compare(password, data[0].password)
            .then(resultado => {
                if (resultado === true) {
                    //Generar token
                    delete data[0].password;
                    return auth.asignarToken({ ...fila })
                } else {
                    throw new Error('Informacion Invalida');
                }
            })

    }
    async function agregar(data) {
        const authData = {
            id: data.id
        }
        if (data.usuario) {
            authData.usuario = data.usuario;
        }
        if (data.password) {
            authData.password = await bcrypt.hash(data.password.toString(), 5);
        }

        console.log({ data });
        return db.agregar(TABLA, authData);
    }

    async function agregarPassword(data) {
        const authData = {
            id: data.id
        }
        if (data.usuario) {
            authData.usuario = data.usuario;
        }
        if (data.password) {
            //authData.password = data.password;
            authData.password = await bcrypt.hash(data.password.toString(), 5);
        }

        console.log({ data });
        return db.agregarPassword(TABLA, authData);
    }

    return {
        agregar, agregarPassword, login

    }

}