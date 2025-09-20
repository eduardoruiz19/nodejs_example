const express = require('express');

const seguridad = require('./seguridad')
const respuesta = require('../../red/respuestas')
const router = express.Router();
//const controlador = require('./controlador');
const controlador = require('./index');



router.get('/', todos);
router.get('/:id', uno);
router.put('/', seguridad(), eliminar);
router.post('/', seguridad(), agregar);

async function todos(req, res) {
    const items = await controlador.todos()
    respuesta.success(req, res, items, 200)
}

async function uno(req, res) {
    try {
        console.log(req.params.id);
        const items = await controlador.uno(req.params.id)

        respuesta.success(req, res, items, 200)

    } catch (error) {
        console.log(error);
        respuesta.success(req, res, error, 500);
    }
}


async function agregar(req, res, next) {
    try {
        console.log(req.body)
        if (!req.body) {
            console.log('Body es null');
            return;
            return respuesta.error(req, res, 'Campo Id es Requerido', 500);
        }
        //const id = req.body.id;
        const data = await controlador.agregar(req.body);
        console.log({ data });
        //console.log(data.affectedRows);
        const id = req.body.id;
        if (id === 0) {
            mensaje = 'Item Guardado Satisfactoriamente';
        } else {
            mensaje = 'Item actualizado con Exito: ';
        }
        respuesta.success(req, res, mensaje, 201);

    } catch (error) {
        //console.log(error);
        //respuesta.error(req, res, error, 500);
        next(error)
    }
}
async function eliminar(req, res, next) {
    try {
        if (!req.body) {
            return respuesta.error(req, res, 'Campo Id es Requerido', 500);
        }
        const id = req.body.id;
        const data = await controlador.eliminar(req.body);
        //console.log(data);
        //console.log(data.affectedRows);
        if (data.affectedRows > 0) {
            respuesta.success(req, res, 'Item Eliminado Satisfactoriamente', 200);
        } else {
            respuesta.success(req, res, 'No se Encontró Registros con ID: ' + id);
        }

    } catch (error) {
        //console.log(error);
        //respuesta.error(req, res, error, 500);
        next(error)
    }
}
module.exports = router;