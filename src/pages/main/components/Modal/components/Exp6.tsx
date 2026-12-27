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
        <span>Enero a marzo y julio a agosto de 2025</span>
      </p>
      <ul>
        <li>Implementé con Python y PyTorch la <strong>verificación facial 1:1</strong> que complementó el control por huella en una campaña de admisión con aproximadamente 13 000 postulantes.</li>
        <li>Optimicé los modelos con TensorRT y los desplegué en servidores GPU de Massed Compute. Usé WebRTC para transmitir video en tiempo real.</li>
        <li>En pruebas separadas evalué la identificación 1:N con cámaras en los accesos y desarrollé una prueba de concepto con Meta Quest 3.</li>
        <li>Procesé datos faciales y dactilares y generé reportes de similitud facial con Python y Pandas.</li>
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
