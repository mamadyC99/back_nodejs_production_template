const usuariosModel = require("../models/usuarios.models");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const {notifyAdminNewUser} = require('../controllers/sendEmail.controller');
require('dotenv').config();



const registerUsuario = async (req, res, next) => {
    const { contrasena, nombre, apellidos, email } = req.body;
    req.body.contrasena = bcrypt.hashSync(contrasena, 12);

    try {
        const result = await usuariosModel.selectRegisterUsuario(req.body);
        const usuario = await usuariosModel.selectUsuarioById(result.insertId);

        // Responder inmediatamente al frontend
        res.status(200).json(usuario);


        
       
        console.log('📧 Enviando emails de registro en background:');
        
       
        // Notificación al admin
        notifyAdminNewUser({ nombre, apellidos, email })
          .then(() => {
            console.log('✅ Notificación al admin enviada exitosamente');
          })
          .catch((error) => {
            console.error('❌ Error enviando notificación al admin:', error.message);
          });
        
        
    } catch (error) {
        next(error)
    }
}


const getUsuarioById = async (req, res, next)=>{
    const {idUsuario} = req.body
   try {
     const usuario = await usuariosModel.selectUsuarioById(idUsuario);
     res.json(usuario)
   } catch (error) {
    next(error)
   }
}

const getUsuarioByEmail = async (req, res, next)=>{
    const {emailUsuario} = req.body
    try {
      const usuario = await usuariosModel.selectUsuarioByEmail(emailUsuario);
      res.json(usuario)
    } catch (error) {
     next(error)
    }
}

const loginUsuario = async (req, res, next) => {
    /* console.log('🚀 LOGIN REQUEST:', req.body);
    console.log('📧 Email recibido:', JSON.stringify(req.body.email));
    console.log('🔐 Contraseña recibida:', req.body.contrasena ? 'SÍ' : 'NO'); */
    
    try {
        const { email, contrasena } = req.body;
        
        /* console.log('📧 Email después de destructuring:', email);
        console.log('🔐 Contraseña después de destructuring:', contrasena ? 'SÍ' : 'NO'); */

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        /* console.log('✅ Email pasa regex:', emailRegex.test(email)); */

        if (!emailRegex.test(email)) {
            console.log('❌ Email falló regex');
            return res.status(400).json({ message: "Formato email invalido" });
        }

        /* console.log('🔍 Buscando usuario en BD...'); */
        const usuarioData = await usuariosModel.selectUsuarioByEmail(email);
        /* console.log('👤 Usuario encontrado:', !!usuarioData); */

        if (!usuarioData) {
            /* console.log('❌ Usuario no encontrado en BD'); */
            return res.status(404).json({
                message: "Usuario no encontrado, email o/y contraseña incorrecta",
            });
        }

        /* console.log('🔐 Comparando contraseñas...'); */
        const contraseñaCorrecta = bcrypt.compareSync(contrasena, usuarioData.contrasena);
       /*  console.log('✅ Contraseña correcta:', contraseñaCorrecta); */

        if (!contraseñaCorrecta) {
            console.log('❌ Contraseña incorrecta');
            return res.status(401).json({
                message: "Usuario no encontrado, email o/y contraseña incorrecta",
            });
        }

       /*  console.log('🎉 Login exitoso, generando token...'); */
        res.json({
            message: "login correcto",
            token: createUsuarioLogeadoToken(usuarioData),
        });

    } catch (error) {
        console.log('💥 ERROR EN LOGIN:', error);
        res.status(400).json({ message: error.sqlMessage });
    } 
}

const createUsuarioLogeadoToken = (usuarioData) => {
    const obj = {
        rol: usuarioData.rol,
        id: usuarioData.id,
    };

    return jwt.sign(obj, process.env.JWT_SECRET);
};


module.exports = {
    registerUsuario,
    loginUsuario, 
    getUsuarioById, 
    getUsuarioByEmail    
}

