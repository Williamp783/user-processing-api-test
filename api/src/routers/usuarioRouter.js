const express = require('express');
const multer = require('multer');
const usuarioController = require('../controllers/usuarioController');

const router = express.Router();

const upload = multer({
    dest: 'uploads/'
});

router.post(
    '/usuarios/importar',
    upload.single('arquivo'),
    usuarioController.importarUsuarios
);

router.get('/usuarios/:id', usuarioController.buscar);

module.exports = router;