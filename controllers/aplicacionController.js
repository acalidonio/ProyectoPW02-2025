import Aplicacion from "../models/Aplicacion.js";
import Proyecto from "../models/Proyecto.js";

/**
 * @name createAplicacion
 * @description Estudiante aplica a un proyecto
 * @route POST /api/aplicaciones
 * @access Privado (Estudiante/Usuario)
 */
export const createAplicacion = async (req, res) => {
  try {
    const { proyectoId } = req.body;
    const estudianteId = req.usuario.id; // Viene de checkJwt

    // 1. Verificar que el proyecto existe y está activo
    const proyecto = await Proyecto.findById(proyectoId);
    if (!proyecto || !proyecto.activo) {
      return res
        .status(404)
        .json({ msg: "El proyecto no existe o no está activo." });
    }

    // 2. Verificar que el rol sea 'usuario' (estudiante)
    if (req.usuario.rol !== "usuario") {
      return res
        .status(403)
        .json({ msg: "Los administradores no pueden aplicar a proyectos." });
    }

    // 3. Crear la aplicación
    const aplicacion = new Aplicacion({
      proyecto: proyectoId,
      estudiante: estudianteId,
    });

    await aplicacion.save();

    // --- TODO: Integración con MS Graph API ---
    // Aquí es donde llamarías a tu servicio de Graph API para escribir en Excel
    // ej: await graphService.agregarAplicacionExcel(aplicacion, req.usuario, proyecto);

    res
      .status(201)
      .json({ msg: "Aplicación registrada exitosamente.", data: aplicacion });
  } catch (error) {
    // Manejar error de aplicación duplicada (definido en el index del modelo)
    if (error.code === 11000) {
      return res
        .status(400)
        .json({ msg: "Error: Ya has aplicado a este proyecto." });
    }
    console.error(error);
    res.status(500).json({ msg: "Error al registrar la aplicación." });
  }
};

/**
 * @name getAplicacionesPorProyecto
 * @description Admin ve todas las aplicaciones de un proyecto específico
 * @route GET /api/aplicaciones/proyecto/:id
 * @access Privado (Admin)
 */
export const getAplicacionesPorProyecto = async (req, res) => {
  try {
    const { id } = req.params; // ID del Proyecto
    const aplicaciones = await Aplicacion.find({ proyecto: id })
      .populate("estudiante", "nombre correo") // Traer info del estudiante
      .populate("proyecto", "titulo"); // Traer info del proyecto

    res.status(200).json(aplicaciones);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Error al obtener las aplicaciones." });
  }
};

/**
 * @name updateEstadoAplicacion
 * @description Admin actualiza el estado de una aplicación (Aprobar/Rechazar)
 * @route PUT /api/aplicaciones/:id
 * @access Privado (Admin)
 */
export const updateEstadoAplicacion = async (req, res) => {
  try {
    const { id } = req.params; // ID de la Aplicación
    const { estado } = req.body; // 'Aprobada' o 'Rechazada'

    if (!["Aprobada", "Rechazada"].includes(estado)) {
      return res
        .status(400)
        .json({ msg: 'Estado no válido. Debe ser "Aprobada" o "Rechazada".' });
    }

    const aplicacion = await Aplicacion.findById(id);
    if (!aplicacion) {
      return res.status(404).json({ msg: "Aplicación no encontrada." });
    }

    // Solo actualiza si el estado es 'Pendiente' (o la lógica que prefieras)
    if (aplicacion.estado !== "Pendiente") {
      return res
        .status(400)
        .json({
          msg: `La aplicación ya ha sido ${aplicacion.estado.toLowerCase()}.`,
        });
    }

    aplicacion.estado = estado;
    await aplicacion.save();

    res
      .status(200)
      .json({ msg: "Estado de la aplicación actualizado.", data: aplicacion });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Error al actualizar la aplicación." });
  }
};

/**
 * @name getMisAplicaciones
 * @description Estudiante ve todas sus aplicaciones
 * @route GET /api/aplicaciones/mis-aplicaciones
 * @access Privado (Estudiante/Usuario)
 */
export const getMisAplicaciones = async (req, res) => {
  try {
    const estudianteId = req.usuario.id;
    const aplicaciones = await Aplicacion.find({
      estudiante: estudianteId,
    }).populate("proyecto", "titulo descripcion");

    res.status(200).json(aplicaciones);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Error al obtener tus aplicaciones." });
  }
};
