import { CustomCupyIcon, CustomFlaskIcon, CustomGithubIcon, CustomNumpyIcon, CustomOpenCVIcon, CustomPythonIcon, CustomPytorchIcon, CustomReactIcon, CustomRedisIcon, CustomTornadoIcon } from "../../../icons/IconsAll";
import { ModalCarousel, TechStack } from "./ModalContent";
import Img1 from "./exp1_assets/Login.webp";
import Img2 from "./exp1_assets/Dashboard.webp";
import Img3 from "./exp1_assets/FacialRecognition.webp";

const Exp1 = () => {
  return (
    <div>
      <p className="modal-meta">
        <strong>OTI - UNAP</strong>
        <span>Agosto 2024 - Diciembre 2024</span>
      </p>
      <ModalCarousel
        images={[
          {
            src: Img1,
            alt: "Formulario de inicio de sesión con usuario y contraseña",
          },
          {
            src: Img2,
            alt: "Panel de monitoreo con usuarios activos, uso de CPU y RAM y gráficos históricos",
          },
          {
            src: Img3,
            alt: "Detección facial en vivo con recuadro verde y confianza del 97 % sobre el rostro de una persona",
          },
        ]}
      />
      <ul>
        <li>Desarrollé un prototipo de <strong>identificación facial 1:N</strong> con Python y PyTorch. Comparaba cada rostro captado por la cámara con una base institucional de miles de fotografías.</li>
        <li>En el comedor universitario probé el sistema con video en vivo y evalué sus límites cuando varias personas aparecían en un mismo cuadro.</li>
        <li>Añadí indicadores de registros y avance al sistema de captura de datos biométricos de postulantes.</li>
      </ul>
      <TechStack
        items={[
          { name: "Python", icon: <CustomPythonIcon /> },
          { name: "React", icon: <CustomReactIcon /> },
          { name: "Flask", icon: <CustomFlaskIcon /> },
          { name: "PyTorch", icon: <CustomPytorchIcon /> },
          { name: "Tornado", icon: <CustomTornadoIcon /> },
          { name: "OpenCV", icon: <CustomOpenCVIcon /> },
          { name: "CuPy", icon: <CustomCupyIcon /> },
          { name: "NumPy", icon: <CustomNumpyIcon /> },
          { name: "Redis", icon: <CustomRedisIcon /> },
          { name: "GitHub", icon: <CustomGithubIcon /> },
        ]}
      />
    </div>
  );
};

export default Exp1;
