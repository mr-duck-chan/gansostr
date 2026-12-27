import { NodesDescription } from "../../../../../infoToShow/AllTreev2.json";
import { LinkedinOutlined } from "@ant-design/icons";
import { CustomGithubIcon } from "../../../icons/IconsAll";
import GenericBox from "./GenericBox";

const MeComponent = () => {
  return (
    <GenericBox>
      <div className="modal-profile">
        <img
          src="/me.jpeg"
          alt="Foto de Carlos Huanca"
          className="modal-profile-photo"
        />
        <p className="modal-lead">{NodesDescription.me1.all_info}</p>
      </div>
      <p>En FotoPayer me ocupo del producto completo, desde el procesamiento por lotes hasta los pagos. En Mendel trabajé en la migración de cuatro sistemas de .NET a Next.js.</p>
      <p><strong>Formación</strong> · Universidad Nacional del Altiplano, Puno (2020–2024). Bachiller y título profesional.</p>
      <p><strong>Idiomas</strong> · Español nativo e inglés intermedio (B1).</p>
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
        <a href="/CV_DEV_A.pdf" target="_blank" rel="noreferrer">
          Ver CV en PDF
        </a>
      </div>
    </GenericBox>
  );
};

export default MeComponent;
