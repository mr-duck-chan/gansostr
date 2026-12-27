import english from "../../../../../infoToShow/english.json";
import { UseContextMainPage } from "../../../Context/ContextMainPage";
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
  const { t, language } = UseContextMainPage();
  return (
    <div>
      <p className="modal-role">{t("Líder de proyecto y desarrollo voluntario", "Volunteer project and development lead")}</p>
      <p className="modal-meta">
        <strong>OTI - UNAP</strong>
        <span>{t("Julio 2023 - Julio 2024", english.exp2.period)}</span>
      </p>
      <ModalCarousel
        images={[
          {
            src: Img1,
            alt: t("Pantalla de inicio de sesión de FINESI Photo Administrator", "FINESI Photo Administrator sign-in screen"),
          },
          {
            src: Img2,
            alt: t("Vista de Toma de Fotos con cámara web, campo DNI y espacios para foto tomada y guardada", "Webcam capture with national ID field and previews of captured and saved photos"),
          },
          {
            src: Img3,
            alt: t("Página de Verificación con comparación de dos fotos, umbral y botón Buscar por rostro", "Two-photo comparison with a threshold and a face search button"),
          },
          {
            src: Img4,
            alt: t("Página de administración con tabla de fotos procesadas y filtro por fecha", "Processed photos table with a date filter"),
          },
        ]}
      />
      {language === "en" ? (
        <ul>
          <li>I led development of <strong>FINESI Photo Administrator</strong> to automate university ID photo preparation.</li>
          <li>I integrated national ID registration, photo capture and PyTorch processing to meet SUNEDU specifications. Staff could export photos in batches for printing.</li>
          <li>Photos were ready at the end of each session, eliminating <strong>two weeks or more</strong> of manual editing.</li>
          <li>I also built an experimental API for 1:N facial identification.</li>
        </ul>
      ) : (
        <ul>
          <li>Lideré el desarrollo de <strong>FINESI Photo Administrator</strong> para automatizar la preparación de fotos de carnés universitarios.</li>
          <li>Integré el registro por DNI, la captura y el procesamiento con PyTorch según las especificaciones de SUNEDU. El personal podía exportar las imágenes por lotes para impresión.</li>
          <li>Las fotos quedaban listas al terminar cada jornada. Así eliminamos una etapa de edición manual que tomaba <strong>unas dos semanas o más</strong>.</li>
          <li>También desarrollé un prototipo de identificación facial 1:N mediante una API.</li>
        </ul>
      )}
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
