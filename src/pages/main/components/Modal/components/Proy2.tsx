import { UseContextMainPage } from "../../../Context/ContextMainPage";
import { CustomGithubIcon, CustomReactIcon } from "../../../icons/IconsAll";
import { ModalCarousel, TechStack } from "./ModalContent";
import Img1 from "./proy2_assets/home.webp";
import Img2 from "./proy2_assets/Ejemplo.webp";

const Proy2 = () => {
  const { t, language } = UseContextMainPage();
  return (
    <div>
      <p className="modal-meta">
        <strong>Stack:</strong>
        <span>React</span>
      </p>
      <ModalCarousel
        images={[
          {
            src: Img1,
            alt: t("Página de blog de C++ con tabla de contenido, menú lateral y ejemplo de código", "C++ blog with a table of contents, sidebar and code sample"),
          },
          {
            src: Img2,
            alt: t("Artículo sobre sentencias if else con ejemplo de código C++", "Article on if-else statements with a C++ example"),
          },
        ]}
      />
      <p className="modal-actions">
        <a
          href="https://github.com/MrGansoStr/reactiw-blognoob"
          target="_blank"
          rel="noreferrer"
        >
          <CustomGithubIcon aria-hidden="true" />
          {t("Repositorio en GitHub", "GitHub repository")}
        </a>
        <a
          href="https://reactiw-blognoob.vercel.app/"
          target="_blank"
          rel="noreferrer"
        >
          {t("Abrir Blog C++", "Open C++ Blog")}
        </a>
      </p>
      {language === "en" ? (
        <ul>
          <li>I built a <strong>C++ learning platform</strong> with structured lessons, from basic syntax to advanced concepts.</li>
          <li>I used React to make code examples, search and navigation accessible on mobile and desktop.</li>
          <li>I designed the site to accommodate future features such as comments and practice exercises.</li>
        </ul>
      ) : (
        <ul>
          <li>
            Diseñé y desarrollé una <strong>plataforma educativa</strong>{" "}
            centrada en la enseñanza de C++, ofreciendo contenido estructurado y
            accesible para aprender este lenguaje de programación.
          </li>
          <li>
            Utilicé <strong>React</strong> como biblioteca principal para crear
            una interfaz interactiva, responsiva y de fácil navegación,
            optimizada para dispositivos móviles y de escritorio.
          </li>
          <li>
            Incorporé características como navegación intuitiva, búsqueda de
            contenido y secciones organizadas para abordar conceptos básicos y
            avanzados de C++.
          </li>
          <li>
            Enfocado en brindar una experiencia de usuario fluida y atractiva,
            integrando diseño visual moderno y prácticas de desarrollo frontend
            eficientes.
          </li>
          <li>
            Proporcioné una base escalable para incluir futuras funcionalidades
            como interacción de usuarios, comentarios y ejercicios prácticos.
          </li>
        </ul>
      )}
      <TechStack
        items={[
          { name: "React", icon: <CustomReactIcon /> },
          { name: "GitHub", icon: <CustomGithubIcon /> },
        ]}
      />
    </div>
  );
};

export default Proy2;
