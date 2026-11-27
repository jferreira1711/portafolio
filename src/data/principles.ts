import type { Principle } from "../types/content";

/** CÓMO TRABAJO. Cada principio sale de una decisión real de un proyecto (`source`). */
export const principles: Principle[] = [
  {
    title: "Trabajar con las restricciones reales",
    body: "Si el cliente no puede cambiar su sistema, la solución se construye al lado, no encima. Sin acceso al código ni a la base de datos del proveedor, el sistema de alertas solo lee y nunca escribe.",
    source: "alertas-inventario",
  },
  {
    title: "Infraestructura proporcional al problema",
    body: "Un chequeo cada media hora no necesita un servidor encendido todo el día. Tareas programadas en GitHub Actions, PostgreSQL serverless y sitios estáticos, mientras alcancen.",
    source: "alertas-inventario",
  },
  {
    title: "El usuario mantiene el control",
    body: "El software propone y la persona decide. Horario avisa cuando el día no alcanza, pero nunca recorta nada por su cuenta. El bot de finanzas pide confirmación antes de guardar.",
    source: "horario",
  },
  {
    title: "Avisos que no se vuelven ruido",
    body: "Una alerta repetida cada 30 minutos se deja de leer. Se avisa cuando algo cambia, y también cuando el propio sistema deja de funcionar.",
    source: "alertas-inventario",
  },
];
