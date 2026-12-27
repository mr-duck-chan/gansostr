import { UseContextMainPage } from "../../../Context/ContextMainPage";
import { CustomGithubIcon, CustomMaterialUIIcon, CustomMongoIcon, CustomNodeJSIcon, CustomReactIcon } from "../../../icons/IconsAll";
import { ModalCarousel, TechStack } from "./ModalContent";
import Img1 from "./proy1_assets/Home.webp";
import Img2 from "./proy1_assets/Login.webp";
import Img3 from "./proy1_assets/Registro.webp";
import Img4 from "./proy1_assets/private.webp";
import Img5 from "./proy1_assets/recoveryPass.webp";

const Proy1 = () => {
  const { t, language } = UseContextMainPage();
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
            alt: t("Calculadora de StatCJ con tabla de frecuencias y medidas de tendencia central", "StatCJ calculator with frequency table and measures of central tendency"),
          },
          {
            src: Img2,
            alt: t("Formulario de inicio de sesión de StatCJ con usuario y contraseña", "StatCJ sign-in form"),
          },
          {
            src: Img3,
            alt: t("Formulario de registro de StatCJ con usuario, contraseña, email y nombres", "StatCJ registration form with account and contact fields"),
          },
          {
            src: Img4,
            alt: t("Perfil de usuario de StatCJ con menú de sesión abierto", "StatCJ user profile with the account menu open"),
          },
          {
            src: Img5,
            alt: t("Ventana de StatCJ para ingresar una nueva contraseña", "StatCJ password reset dialog"),
          },
        ]}
      />
      <p className="modal-actions">
        <a href="https://github.com/MrGansoStr/statcj" target="_blank" rel="noreferrer">
          <CustomGithubIcon aria-hidden="true" />
          {t("Repositorio en GitHub", "GitHub repository")}
        </a>
        <a href="https://statcj.vercel.app" target="_blank" rel="noreferrer">
          {t("Abrir StatCJ", "Open StatCJ")}
        </a>
      </p>
      {language === "en" ? (
        <ul>
          <li>I designed StatCJ as an interactive tool for learning statistics through calculations and examples.</li>
          <li>I built an Express REST API for accounts and comments backed by MongoDB Atlas.</li>
          <li>I used React and Redux to manage the interface and application state across devices.</li>
          <li>I set up deployment and maintenance workflows and worked on performance and security.</li>
        </ul>
      ) : (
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
      )}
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
