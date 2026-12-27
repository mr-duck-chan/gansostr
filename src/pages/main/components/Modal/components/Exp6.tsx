import {
  CustomGithubIcon,
  CustomPythonIcon,
  CustomPytorchIcon,
  CustomReactIcon,
  CustomScikitlearnIcon,
  CustomTornadoIcon,
} from "../../../icons/IconsAll";
import { TechStack } from "./ModalContent";

const Exp6 = () => {
  return (
    <div>
      <p className="modal-meta">
        <strong>Dirección de Admisión - UNAP</strong>
        <span>Enero 2025 - Julio 2025</span>
      </p>
      <ul>
        <li>
          Mantenimiento de <strong>sistemas biométricos</strong> faciales
          (VGGFace2) y de sistemas de Inteligencia Artificial con inferencia
          de modelos optimizados con <strong>TensorRT</strong> en tiempo real
          sobre un servidor con <strong>WEBRTC</strong>.
        </li>
        <li>
          Generación de reportes de <strong>similitud facial</strong> general
          con <strong>PyTorch, Pandas y Seaborn</strong>.
        </li>
        <li>
          Ejecución de <strong>ETL facial y ETL dactilar</strong> con{" "}
          <strong>PyTorch</strong> y Griaule para alimentar los procesos de
          identificación.
        </li>
        <li>
          Implementé y desplegué un sistema de <strong>detección e
          identificación facial en tiempo real</strong> utilizando PyTorch,
          Python, React y <strong>WebSockets</strong>.
        </li>
        <li>
          La solución fue probada y utilizada durante la fase de
          inscripciones e ingreso al examen de admisión de la UNAP para
          verificar la identidad de <strong>13 mil postulantes</strong>.
        </li>
      </ul>
      <TechStack
        items={[
          { name: "Python", icon: <CustomPythonIcon /> },
          { name: "PyTorch", icon: <CustomPytorchIcon /> },
          { name: "React", icon: <CustomReactIcon /> },
          { name: "Scikit-learn", icon: <CustomScikitlearnIcon /> },
          { name: "Tornado", icon: <CustomTornadoIcon /> },
          { name: "GitHub", icon: <CustomGithubIcon /> },
        ]}
      />
    </div>
  );
};

export default Exp6;
