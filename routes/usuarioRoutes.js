import express from "express";
import {
  registrarUsuario,
  loginUsuario,
  getPerfil,
} from "../controllers/usuarioController.js";
import { checkJwt } from "../middlewares/auth.middleware.js";

const router = express.Router();

// POST /api/usuarios/ (En teoria podria funcionar para registrar admins tmb)
router.post("/", registrarUsuario);

// POST /api/usuarios/login
router.post("/login", loginUsuario);

router.get("/perfil", checkJwt, getPerfil);

export default router;