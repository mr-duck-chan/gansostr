import {
  CustomFlaskIcon,
  CustomMysqlIcon,
  CustomPythonIcon,
  CustomPytorchIcon,
  CustomReactIcon,
  CustomTypescriptIcon,
} from "../../../icons/IconsAll";
import { ModalCarousel, TechStack } from "./ModalContent";
import Img1 from "./exp2_assets/login.webp";
import Img2 from "./exp2_assets/take_photo.webp";
import Img3 from "./exp2_assets/verify.webp";
import Img4 from "./exp2_assets/admin.webp";

const Exp2 = () => {
  return (
    <div>
      <p className="modal-role">Líder de proyecto y desarrollo voluntario</p>
      <p className="modal-meta">
        <strong>OTI - UNAP</strong>
        <span>Julio 2023 - Julio 2024</span>
      </p>
      <ModalCarousel
        images={[
          {
            src: Img1,
            alt: "Pantalla de inicio de sesión de FINESI Photo Administrator",
          },
          {
            src: Img2,
            alt: "Vista de Toma de Fotos con cámara web, campo DNI y espacios para foto tomada y guardada",
          },
          {
            src: Img3,
            alt: "Página de Verificación con comparación de dos fotos, umbral y botón Buscar por rostro",
          },
          {
            src: Img4,
            alt: "Página de administración con tabla de fotos procesadas y filtro por fecha",
          },
        ]}
      />
      <ul>
        <li>
          Lideré el desarrollo integral del proyecto{" "}
          <strong>FINESI Photo Administrator</strong>, un sistema innovador
          diseñado para optimizar la toma y procesamiento de carnets
          universitarios, reduciendo significativamente el tiempo requerido
          por procesos manuales y aumentando la precisión gracias a la
          integración de modelos de Inteligencia Artificial.
        </li>
        <li>
          Diseñé la arquitectura de la API REST, asegurando escalabilidad y
          eficiencia en las comunicaciones entre los diferentes módulos del
          sistema.
        </li>
        <li>
          Implementé un sistema automatizado de procesamiento de imágenes
          utilizando <strong>Python, PyTorch y Flask</strong>, capaz de
          identificar y corregir errores comunes en las fotos de los
          estudiantes, como ajustes de orientación y mejora de calidad.
        </li>
        <li>
          Desarrollé una interfaz de usuario intuitiva y funcional utilizando{" "}
          <strong>ReactJS</strong>, destinada al personal encargado de la
          captura de fotografías, logrando una adopción rápida del sistema y
          reduciendo la curva de aprendizaje.
        </li>
        <li>
          Realicé pruebas exhaustivas de calidad y optimización del flujo de
          trabajo, lo que resultó en un sistema robusto capaz de manejar un
          alto volumen de usuarios simultáneamente.
        </li>
        <li>
          Brindé capacitaciones al personal administrativo para garantizar una
          correcta operación del sistema y documenté todos los procesos
          técnicos para facilitar futuras actualizaciones y mantenimiento.
        </li>
        <li>
          Gestioné la colaboración entre diferentes equipos dentro del
          proyecto, coordinando tareas con diseñadores, desarrolladores y
          usuarios finales para alinear las funcionalidades del sistema con
          los objetivos de la universidad.
        </li>
        <li>
          Logré que el sistema automatizado sea adoptado por el comedor
          universitario, extendiendo su uso más allá del ámbito original del
          proyecto.
        </li>
      </ul>
      <TechStack
        items={[
          { name: "Python", icon: <CustomPythonIcon /> },
          { name: "React", icon: <CustomReactIcon /> },
          { name: "TypeScript", icon: <CustomTypescriptIcon /> },
          { name: "Flask", icon: <CustomFlaskIcon /> },
          { name: "PyTorch", icon: <CustomPytorchIcon /> },
          { name: "MySQL", icon: <CustomMysqlIcon /> },
        ]}
      />
    </div>
  );
};

export default Exp2;
