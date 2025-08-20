const db = require("../config/db.config");


const selectRegisterUsuario = async ({ nombre, apellidos, email, contrasena})=>{
    const [result] = await db.query('INSERT INTO usuarios(nombre, apellidos, email, contrasena) VALUES(?,?,?,?)', [nombre, apellidos, email, contrasena]);

    return result;
}



const selectUsuarioById = async (idUsuario) => {
    const [result] = await db.query("select * from usuarios where id = ?", [ idUsuario]);

    if (result.length === 0) return null;
    return result[0];
};


const selectUsuarioByEmail = async (emailUsuario) => {
    const [result] = await db.query("select * from usuarios where email = ?", [ emailUsuario]);

    if (result.length === 0) return null;
    return result[0];
};



module.exports = {
    selectRegisterUsuario,
     selectUsuarioById,
    selectUsuarioByEmail 
}
