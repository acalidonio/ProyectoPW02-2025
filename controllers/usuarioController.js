import Usuario from "../models/Usuario.js";

// Registrar Usuario
const registrarUsuario = async (req, res) => {
  const { nombre, correo, contraseña, rol } = req.body;

  try {
    let usuario = await Usuario.findOne({ correo }).select("+contraseña");
    if (usuario) {
      return res
        .status(400)
        .json({ msg: "Error: El correo ya está registrado." });
    }

    usuario = new Usuario(req.body);

    await usuario.save();

    res.status(201).json({ msg: "Usuario creado exitosamente." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Hubo un error en el servidor." });
  }
};

// Login
const loginUsuario = async (req, res) => {
  const { correo, contraseña } = req.body;

  try {
    const usuario = await Usuario.findOne({ correo });
    if (!usuario) {
      return res.status(404).json({ msg: "Usuario no encontrado." });
    }

    const passwordCorrecto = await usuario.comprobarContraseña(contraseña);

    if (!passwordCorrecto) {
      return res.status(401).json({ msg: "Contraseña incorrecta." });
    }

    const payload = {
      id: usuario._id,
      nombre: usuario.nombre,
      rol: usuario.rol,
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "8h",
    });

    // Responder al cliente con el token
    res.status(200).json({
      msg: "Login exitoso",
      token,
      usuario: {
        id: usuario._id,
        nombre: usuario.nombre,
        correo: usuario.correo,
        rol: usuario.rol,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Hubo un error en el servidor." });
  }
};

// AÑADIR: Controlador para la ruta de perfil
const getPerfil = async (req, res) => {
  try {
    // req.usuario fue inyectado por el middleware checkJwt
    // No necesitamos buscarlo de nuevo, solo devolverlo
    res.status(200).json(req.usuario);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: 'Hubo un error al obtener el perfil.' });
  }
};

export {
  registrarUsuario,
  loginUsuario,
  getPerfil,
};
