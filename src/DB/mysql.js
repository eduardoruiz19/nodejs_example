const mysql = require('mysql');
const config = require('../config')

const prueba = {
    id: 1,
    nombre: 'juan',
    edad: 43
}

const dbconfig = {
    host: config.mysql.host,
    user: config.mysql.user,
    password: config.mysql.password,
    database: config.mysql.database,
}

let conexion;
function conMysql() {
    conexion = mysql.createConnection(dbconfig);
    conexion.connect((err) => {
        if (err) {
            console.log('[db err]', err);
            setTimeout(conMysql, 200);
        } else {
            console.log('DB Conectada!');
        }
    });
    conexion.on('error', err => {
        console.log('[db err]', err);
        if (err.code === 'PROTOCOL_CONECTION_LOST') {
            conMysql();
        } else {
            throw err;
        }
    })
}
conMysql();

function todos(tabla) {
    //return 'Todos';
    return new Promise((resolve, reject) => {
        conexion.query(`SELECT * FROM ${tabla}`, (error, result) => {
            return error ? reject(error) : resolve(result);
        })
    });
}


function uno(tabla, id) {
    return new Promise((resolve, reject) => {
        conexion.query(`SELECT * FROM ${tabla} WHERE id=${id}`, (error, result) => {
            //if (error) return reject(error);
            //resolve(result);            
            return error ? reject(error) : resolve(result);

        })
    });

}


function query(tabla, consulta) {
    return new Promise((resolve, reject) => {
        conexion.query(`SELECT * FROM ${tabla} WHERE ?`, consulta, (error, result) => {
            //if (error) return reject(error);
            //resolve(result);            
            return error ? reject(error) : resolve(result);

        })
    });

}

function eliminar(tabla, data) {
    console.log(data.id);
    return new Promise((resolve, reject) => {
        const cad = `delete FROM ${tabla} WHERE id=?`;
        console.log({ cad });
        conexion.query(cad, data.id, (error, result) => {
            //console.log(result);
            return error ? reject(error) : resolve(result);

        })
    });

}

function agregar(tabla, data) {
    if (!data) return ("Faltan campos Requeridos");
    if (data.id === 0) {
        return insertar(tabla, data);
    } else {
        return actualizar(tabla, data);
    }

}


function agregarPassword(tabla, data) {
    return insertar(tabla, data);

}


function insertar(tabla, data) {
    console.log(data);
    return new Promise((resolve, reject) => {
        const cad = `insert into  ${tabla} SET ?`;
        console.log({ cad });
        conexion.query(cad, data, (error, result) => {
            return error ? reject(error) : resolve(result);

        })
    });

}
function insertarUsuario(tabla, data) {
    console.log(data);
    return new Promise((resolve, reject) => {
        const cad = `insert into  ${tabla} SET ?`;
        console.log({ cad });
        conexion.query(cad, data, (error, result) => {
            return error ? reject(error) : resolve(result);

        })
    });

}



function actualizar(tabla, data) {
    return new Promise((resolve, reject) => {
        const cad = `UPDATE ${tabla} SET ? WHERE id=?`;
        console.log({ cad });
        conexion.query(cad, [data, data.id], (error, result) => {
            //console.log(result);
            return error ? reject(error) : resolve(result);

        })
    });

}

module.exports = {
    todos,
    uno,
    agregar,
    eliminar,
    insertar,
    actualizar,
    insertarUsuario,
    agregarPassword,
    query
}