import { UseContextMainPage } from "../../../Context/ContextMainPage";
import { localizedNodes } from "../../Explorer/portfolioData";
import { LinkedinOutlined } from "@ant-design/icons";
import { CustomGithubIcon } from "../../../icons/IconsAll";
import GenericBox from "./GenericBox";

const MeComponent = () => {
  const { language, cv, t } = UseContextMainPage();
  return (
    <GenericBox>
      <div className="modal-profile">
        <img
          src="/me.jpeg"
          alt="Carlos Huanca"
          className="modal-profile-photo"
        />
        <p className="modal-lead">{localizedNodes[language].get("me1")?.description}</p>
      </div>
      <p>{t("En FotoPayer me ocupo del producto completo, desde el procesamiento por lotes hasta los pagos. En Mendel trabajé en la migración de cuatro sistemas de .NET a Next.js.", "At FotoPayer I build everything from batch processing to payments. At Mendel I helped migrate four systems from .NET to Next.js.")}</p>
      <p><strong>{t("Formación", "Education")}</strong> · Universidad Nacional del Altiplano, Puno (2020–2024). {t("Bachiller y título profesional.", "Bachelor’s degree and professional title in Statistical Engineering and Computer Science.")}</p>
      <p><strong>{t("Idiomas", "Languages")}</strong> · {t("Español nativo e inglés intermedio (B1).", "Native Spanish and intermediate English (B1).")}</p>
      <div className="modal-social">
        <a
          href="https://www.linkedin.com/in/carlos-huanca-newstr/"
          target="_blank"
          rel="noreferrer"
        >
          <LinkedinOutlined aria-hidden="true" />
          LinkedIn
        </a>
        <a
          href="https://github.com/mr-duck-chan/"
          target="_blank"
          rel="noreferrer"
        >
          <CustomGithubIcon aria-hidden="true" />
          GitHub
        </a>
      </div>
      <div className="modal-social">
        <a href={cv} target="_blank" rel="noreferrer">
          {t("Ver CV en PDF", "View CV as PDF")}
        </a>
      </div>
    </GenericBox>
  );
};

export default MeComponent;
