import mongoose from "mongoose";

const proyectoSchema = new mongoose.Schema(
  {
    titulo: {
      type: String,
      required: true,
      trim: true,
    },
    descripcion: {
      type: String,
      required: true,
      trim: true,
    },
    // Relación con la Institución que ofrece
    institucion: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Institucion",
      required: true,
    },
    // Relación con el Admin que lo publicó
    publicadoPor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Usuario",
      required: true,
    },
    activo: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Proyecto = mongoose.model("Proyecto", proyectoSchema);
export default Proyecto;
