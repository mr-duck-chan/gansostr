import { CustomGithubIcon, CustomMaterialUIIcon, CustomMongoIcon, CustomNodeJSIcon, CustomReactIcon } from "../../../icons/IconsAll";
import { ModalCarousel, TechStack } from "./ModalContent";
import Img1 from "./proy1_assets/Home.webp";
import Img2 from "./proy1_assets/Login.webp";
import Img3 from "./proy1_assets/Registro.webp";
import Img4 from "./proy1_assets/private.webp";
import Img5 from "./proy1_assets/recoveryPass.webp";

const Proy1 = () => {
  return (
    <div>
      <p className="modal-meta">
        <strong>Stack:</strong>
        <span>React, MongoDB, Express, Redux, DevOps Tooling</span>
      </p>
      <ModalCarousel
        images={[
          {
            src: Img1,
            alt: "Calculadora de StatCJ con tabla de frecuencias y medidas de tendencia central",
          },
          {
            src: Img2,
            alt: "Formulario de inicio de sesión de StatCJ con usuario y contraseña",
          },
          {
            src: Img3,
            alt: "Formulario de registro de StatCJ con usuario, contraseña, email y nombres",
          },
          {
            src: Img4,
            alt: "Perfil de usuario de StatCJ con menú de sesión abierto",
          },
          {
            src: Img5,
            alt: "Ventana de StatCJ para ingresar una nueva contraseña",
          },
        ]}
      />
      <p className="modal-actions">
        <a href="https://github.com/MrGansoStr/statcj" target="_blank" rel="noreferrer">
          <CustomGithubIcon aria-hidden="true" />
          Repositorio en GitHub
        </a>
        <a href="https://statcj.vercel.app" target="_blank" rel="noreferrer">
          Abrir StatCJ
        </a>
      </p>
      <ul>
        <li>
          Diseñado y desarrollado como una herramienta interactiva para el
          aprendizaje de <strong>estadística</strong>, facilitando a los
          usuarios explorar conceptos clave a través de una interfaz amigable.
        </li>
        <li>
          Creación de una <strong>API RESTful</strong> que permite el manejo
          eficiente de usuarios y comentarios, con conexión segura a una base
          de datos <strong>MongoDB Atlas</strong>.
        </li>
        <li>
          Desarrollo del <strong>front-end</strong> con <strong>React</strong>
          , asegurando una experiencia de usuario responsiva e intuitiva, y
          gestión de estado implementada con <strong>Redux</strong>.
        </li>
        <li>
          Construcción del <strong>backend</strong> con{" "}
          <strong>Express</strong>, utilizando middleware y endpoints
          optimizados para la comunicación entre cliente y servidor.
        </li>
        <li>
          Implementación de buenas prácticas de <strong>DevOps</strong> para
          despliegue y mantenimiento, integrando herramientas modernas para la
          gestión de infraestructura y despliegues continuos.
        </li>
        <li>
          Enfoque en el rendimiento y seguridad del sistema, asegurando una
          experiencia confiable para los usuarios finales.
        </li>
      </ul>
      <TechStack
        items={[
          { name: "React", icon: <CustomReactIcon /> },
          { name: "Node.js", icon: <CustomNodeJSIcon /> },
          { name: "MongoDB", icon: <CustomMongoIcon /> },
          { name: "Material UI", icon: <CustomMaterialUIIcon /> },
          { name: "GitHub", icon: <CustomGithubIcon /> },
        ]}
      />
    </div>
  );
};

export default Proy1;
