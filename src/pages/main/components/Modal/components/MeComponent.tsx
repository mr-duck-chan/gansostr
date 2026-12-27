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
        <p className="modal-lead">
          Bachiller en Ingeniería Estadística e Informática. Disfruto resolver
          problemas con pensamiento lógico y creativo, con un enfoque
          estructurado, funcional y eficiente. Desarrollo full-stack (React,
          Node.js, Python) y aplicaciones de Machine Learning con PyTorch.
        </p>
      </div>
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
          href="https://github.com/MrGansoStr/"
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
