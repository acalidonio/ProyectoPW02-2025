import jwt from 'jsonwebtoken';
import Usuario from '../models/Usuario.js';

/**
 * @name checkJwt
 * @description Verifica el token JWT de la cabecera y adjunta el usuario a `req.usuario`
 */
export const checkJwt = async (req, res, next) => {
  let token;
  // El token debe venir en el header Authorization como "Bearer <token>"
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // 1. Obtener el token (quitando "Bearer ")
      token = req.headers.authorization.split(' ')[1];

      // 2. Verificar el token usando el mismo SECRET que usó el controlador de login
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // 3. Obtener el usuario desde la BD (sin la contraseña) y adjuntarlo a la request
      // req.usuario estará disponible en todas las rutas protegidas
      req.usuario = await Usuario.findById(decoded.id).select('-contraseña');

      if (!req.usuario) {
         return res.status(401).json({ msg: 'Usuario no encontrado.' });
      }

      next(); // Pasa al siguiente middleware o controlador
    } catch (error) {
      console.error('Error de autenticación:', error.message);
      return res.status(401).json({ msg: 'Token inválido.' });
    }
  }

  if (!token) {
    return res.status(401).json({ msg: 'Token no existente.' });
  }
};

export const isAdmin = (req, res, next) => {
  if (req.usuario && req.usuario.rol === 'admin') {
    next(); // Check que el user sea admin
  } else {
    return res.status(403).json({ msg: 'Acceso denegado.' });
  }
};
