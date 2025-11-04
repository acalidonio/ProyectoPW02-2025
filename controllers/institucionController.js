import Institucion from "../models/Institucion.js";

/**
 * @name createInstitucion
 * @description Admin crea una nueva institución
 * @route POST /api/instituciones
 * @access Privado (Admin)
 */
export const createInstitucion = async (req, res) => {
  try {
    const { nombre } = req.body;

    let institucion = await Institucion.findOne({ nombre });
    if (institucion) {
      return res
        .status(400)
        .json({ msg: "La institución con ese nombre ya existe." });
    }

    institucion = new Institucion(req.body);
    await institucion.save();
    res
      .status(201)
      .json({ msg: "Institución creada exitosamente", data: institucion });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ msg: "Error en el servidor al crear la institución." });
  }
};

/**
 * @name getInstituciones
 * @description Obtiene todas las instituciones
 * @route GET /api/instituciones
 * @access Privado (Admin) - O puede ser público si los estudiantes necesitan filtrar por ellas
 */
export const getInstituciones = async (req, res) => {
  try {
    const instituciones = await Institucion.find();
    res.status(200).json(instituciones);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Error al obtener las instituciones." });
  }
};

/**
 * @name updateInstitucion
 * @description Admin actualiza una institución
 * @route PUT /api/instituciones/:id
 * @access Privado (Admin)
 */
export const updateInstitucion = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, direccion, correo, telefono } = req.body;

    let institucion = await Institucion.findById(id);
    if (!institucion) {
      return res.status(404).json({ msg: "Institución no encontrada." });
    }

    // Actualizar campos
    institucion.nombre = nombre || institucion.nombre;
    institucion.direccion = direccion || institucion.direccion;
    institucion.correo = correo || institucion.correo;
    institucion.telefono = telefono || institucion.telefono;

    const institucionActualizada = await institucion.save();
    res
      .status(200)
      .json({ msg: "Institución actualizada", data: institucionActualizada });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Error al actualizar la institución." });
  }
};

// Puedes añadir deleteInstitucion si es necesario
