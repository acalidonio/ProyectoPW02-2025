import express from 'express';
import { createInstitucion, getInstituciones, updateInstitucion } from '../controllers/institucionController.js';
import { checkJwt, isAdmin } from '../middlewares/auth.middleware.js';

const router = express.Router();

// ---- RUTAS DE ADMINISTRADOR ----
// Aplicamos los middlewares a todas las rutas de este archivo
// 1. Debe tener un token válido (checkJwt)
// 2. Debe tener el rol 'admin' (isAdmin)
router.use(checkJwt, isAdmin);

// GET /api/instituciones
router.get('/', getInstituciones);

// POST /api/instituciones
router.post('/', createInstitucion);

// PUT /api/instituciones/:id
router.put('/:id', updateInstitucion);

// DELETE /api/instituciones/:id (Añadir si es necesario)
// router.delete('/:id', deleteInstitucion);

export default router;
