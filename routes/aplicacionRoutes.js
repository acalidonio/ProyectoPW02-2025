import express from 'express';
import { 
  createAplicacion, 
  getAplicacionesPorProyecto, 
  updateEstadoAplicacion,
  getMisAplicaciones
} from '../controllers/aplicacionController.js';
import { checkJwt, isAdmin } from '../middlewares/auth.middleware.js';

const router = express.Router();

// --- Ruta de Estudiante ---
// POST /api/aplicaciones (Estudiante aplica a proyecto)
router.post('/', checkJwt, createAplicacion);

// GET /api/aplicaciones/mis-aplicaciones (Estudiante ve sus aplicaciones)
router.get('/mis-aplicaciones', checkJwt, getMisAplicaciones);

// --- Rutas de Admin ---
// GET /api/aplicaciones/proyecto/:id (Admin ve aplicantes de un proyecto)
router.get('/proyecto/:id', [checkJwt, isAdmin], getAplicacionesPorProyecto);

// PUT /api/aplicaciones/:id (Admin aprueba/rechaza)
router.put('/:id', [checkJwt, isAdmin], updateEstadoAplicacion);

export default router;
