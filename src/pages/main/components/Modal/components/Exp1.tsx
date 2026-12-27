import english from "../../../../../infoToShow/english.json";
import { UseContextMainPage } from "../../../Context/ContextMainPage";
import { CustomCupyIcon, CustomFlaskIcon, CustomGithubIcon, CustomNumpyIcon, CustomOpenCVIcon, CustomPythonIcon, CustomPytorchIcon, CustomReactIcon, CustomRedisIcon, CustomTornadoIcon } from "../../../icons/IconsAll";
import { ModalCarousel, TechStack } from "./ModalContent";
import Img1 from "./exp1_assets/Login.webp";
import Img2 from "./exp1_assets/Dashboard.webp";
import Img3 from "./exp1_assets/FacialRecognition.webp";

const Exp1 = () => {
  const { t, language } = UseContextMainPage();
  return (
    <div>
      <p className="modal-meta">
        <strong>OTI - UNAP</strong>
        <span>{t("Agosto 2024 - Diciembre 2024", english.exp1.period)}</span>
      </p>
      <ModalCarousel
        images={[
          {
            src: Img1,
            alt: t("Formulario de inicio de sesión con usuario y contraseña", "Sign-in form with username and password"),
          },
          {
            src: Img2,
            alt: t("Panel de monitoreo con usuarios activos, uso de CPU y RAM y gráficos históricos", "Monitoring dashboard with active users, CPU and RAM use and historical charts"),
          },
          {
            src: Img3,
            alt: t("Detección facial en vivo con recuadro verde y confianza del 97 % sobre el rostro de una persona", "Live face detection with a green box and 97% confidence"),
          },
        ]}
      />
      {language === "en" ? (
        <ul>
          <li>I built a <strong>1:N facial identification prototype</strong> in Python and PyTorch. It compared faces in a live video stream against thousands of student photos.</li>
          <li>I piloted the system in the university dining hall to assess how well it identified several people in the same frame.</li>
          <li>I added registration counts and progress indicators to the biometric data collection system for applicants.</li>
        </ul>
      ) : (
        <ul>
          <li>Desarrollé un prototipo de <strong>identificación facial 1:N</strong> con Python y PyTorch. Comparaba cada rostro captado por la cámara con una base institucional de miles de fotografías.</li>
          <li>En el comedor universitario probé el sistema con video en vivo y evalué sus límites cuando varias personas aparecían en un mismo cuadro.</li>
          <li>Añadí indicadores de registros y avance al sistema de captura de datos biométricos de postulantes.</li>
        </ul>
      )}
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
