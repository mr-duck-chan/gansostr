import english from "../../../../../infoToShow/english.json";
import { UseContextMainPage } from "../../../Context/ContextMainPage";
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
  const { t, language } = UseContextMainPage();
  return (
    <div>
      <p className="modal-meta">
        <strong>{t("Dirección de Admisión - UNAP", "Admissions Office · UNAP")}</strong>
        <span>{t("Enero a marzo y julio a agosto de 2025", english.exp6.period)}</span>
      </p>
      {language === "en" ? (
        <ul>
          <li>I built <strong>1:1 facial verification</strong> with Python and PyTorch to supplement fingerprint checks during an admissions cycle with approximately 13,000 applicants.</li>
          <li>I optimized the models with TensorRT, deployed them on Massed Compute GPUs and used WebRTC for live video.</li>
          <li>In separate tests, I evaluated 1:N identification with entrance cameras and built a working Meta Quest 3 prototype.</li>
          <li>I processed face and fingerprint data and generated facial similarity reports using Python and pandas.</li>
        </ul>
      ) : (
        <ul>
          <li>Implementé con Python y PyTorch la <strong>verificación facial 1:1</strong> que complementó el control por huella en una campaña de admisión con aproximadamente 13 000 postulantes.</li>
          <li>Optimicé los modelos con TensorRT y los desplegué en servidores GPU de Massed Compute. Usé WebRTC para transmitir video en tiempo real.</li>
          <li>En pruebas separadas evalué la identificación 1:N con cámaras en los accesos y desarrollé una prueba de concepto con Meta Quest 3.</li>
          <li>Procesé datos faciales y dactilares y generé reportes de similitud facial con Python y Pandas.</li>
        </ul>
      )}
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
