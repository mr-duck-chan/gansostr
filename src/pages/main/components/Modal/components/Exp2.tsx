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
        <li>Lideré el desarrollo de <strong>FINESI Photo Administrator</strong> para automatizar la preparación de fotos de carnés universitarios.</li>
        <li>Integré el registro por DNI, la captura y el procesamiento con PyTorch según las especificaciones de SUNEDU. El personal podía exportar las imágenes por lotes para impresión.</li>
        <li>Las fotos quedaban listas al terminar cada jornada. Así eliminamos una etapa de edición manual que tomaba <strong>unas dos semanas o más</strong>.</li>
        <li>También desarrollé un prototipo de identificación facial 1:N mediante una API.</li>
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
