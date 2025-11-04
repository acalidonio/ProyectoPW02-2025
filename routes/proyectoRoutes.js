import express from 'express';
import { createProyecto, getProyectos, updateProyecto, deleteProyecto } from '../controllers/proyectoController.js';
import { checkJwt, isAdmin } from '../middlewares/auth.middleware.js';

const router = express.Router();

// --- Ruta Pública ---
// GET /api/proyectos (Cualquiera puede ver los proyectos del muro)
router.get('/', getProyectos);

// --- Rutas de Admin ---
// Para crear, actualizar o eliminar, debe ser un admin verificado
router.post('/', [checkJwt, isAdmin], createProyecto);
router.put('/:id', [checkJwt, isAdmin], updateProyecto);
router.delete('/:id', [checkJwt, isAdmin], deleteProyecto);

export default router;
