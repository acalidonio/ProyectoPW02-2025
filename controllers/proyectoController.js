import Proyecto from "../models/Proyecto.js";
import Institucion from "../models/Institucion.js";

/**
 * @name createProyecto
 * @description Admin crea un nuevo proyecto/oportunidad
 * @route POST /api/proyectos
 * @access Privado (Admin)
 */
export const createProyecto = async (req, res) => {
  try {
    const { titulo, descripcion, institucionId } = req.body;

    // 1. Validar que la institución (por ID) exista
    const institucion = await Institucion.findById(institucionId);
    if (!institucion) {
      return res
        .status(404)
        .json({ msg: "La institución especificada no existe." });
    }

    // 2. Crear el proyecto
    const proyecto = new Proyecto({
      titulo,
      descripcion,
      institucion: institucionId,
      publicadoPor: req.usuario.id, // `req.usuario` es inyectado por el middleware `checkJwt`
    });

    // 3. Guardar en BD
    await proyecto.save();

    res
      .status(201)
      .json({ msg: "Proyecto creado exitosamente", data: proyecto });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Error en el servidor al crear el proyecto." });
  }
};

/**
 * @name getProyectos
 * @description Obtiene todos los proyectos (para el muro)
 * @route GET /api/proyectos
 * @access Público
 */
export const getProyectos = async (req, res) => {
  try {
    // .populate() "cruza" la data de las colecciones referenciadas
    const proyectos = await Proyecto.find({ activo: true })
      .populate("institucion", "nombre correo telefono") // Trae solo estos campos de Institucion
      .populate("publicadoPor", "nombre correo"); // Trae nombre y correo del admin que publicó

    res.status(200).json(proyectos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Error al obtener los proyectos." });
  }
};

/**
 * @name updateProyecto
 * @description Admin actualiza un proyecto
 * @route PUT /api/proyectos/:id
 * @access Privado (Admin)
 */
export const updateProyecto = async (req, res) => {
  try {
    const { id } = req.params;
    const { titulo, descripcion, institucionId, activo } = req.body;

    let proyecto = await Proyecto.findById(id);
    if (!proyecto) {
      return res.status(404).json({ msg: "Proyecto no encontrado." });
    }

    // Actualizar campos si vienen en el body
    proyecto.titulo = titulo || proyecto.titulo;
    proyecto.descripcion = descripcion || proyecto.descripcion;
    // Permite marcar como activo/inactivo
    if (activo !== undefined) {
      proyecto.activo = activo;
    }

    if (institucionId) {
      const institucion = await Institucion.findById(institucionId);
      if (!institucion) {
        return res
          .status(404)
          .json({ msg: "La institución especificada no existe." });
      }
      proyecto.institucion = institucionId;
    }

    const proyectoActualizado = await proyecto.save();
    res
      .status(200)
      .json({ msg: "Proyecto actualizado", data: proyectoActualizado });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Error al actualizar el proyecto." });
  }
};

/**
 * @name deleteProyecto
 * @description Admin "elimina" un proyecto (lo marca como inactivo)
 * @route DELETE /api/proyectos/:id
 * @access Privado (Admin)
 */
export const deleteProyecto = async (req, res) => {
  try {
    const { id } = req.params;
    const proyecto = await Proyecto.findById(id);
    if (!proyecto) {
      return res.status(404).json({ msg: "Proyecto no encontrado." });
    }

    // Soft delete: En lugar de borrar, lo marcamos como inactivo
    proyecto.activo = false;
    await proyecto.save();

    // Si quisieras borrado físico (no recomendado):
    // await Proyecto.findByIdAndDelete(id);

    res.status(200).json({ msg: "Proyecto marcado como inactivo." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Error al eliminar el proyecto." });
  }
};
