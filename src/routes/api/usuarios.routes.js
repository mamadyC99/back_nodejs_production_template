const router = require('express').Router();

const { registerUsuario, loginUsuario, getUsuarioById, getUsuarioByEmail } = require('../../controllers/usuarios.controllers');



router.post('/register', registerUsuario);
router.post('/login',loginUsuario); 
router.post('/getusuariobyid', getUsuarioById);
router.post('/getusuariobyemail', getUsuarioByEmail);

module.exports = router;