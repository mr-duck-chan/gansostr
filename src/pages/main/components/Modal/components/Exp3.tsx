import { CustomGithubIcon, CustomNodeJSIcon, CustomPostgreSqlIcon, CustomReactIcon, CustomTypescriptIcon } from "../../../icons/IconsAll";
import { ModalCarousel, TechStack } from "./ModalContent";
import Img1 from "./exp3_assets/main.webp";

const Exp3 = () => {
  return (
    <div>
      <p className="modal-meta">
        <strong>Catastro Web, UNAP</strong>
        <span>Agosto 2023 - Noviembre 2023</span>
      </p>
      <ModalCarousel
        images={[
          {
            src: Img1,
            alt: "Mapa catastral de la UNAP con predios coloreados y panel de filtros",
          },
        ]}
      />
      <p className="modal-actions">
        <a href="https://qmap.vercel.app/" target="_blank" rel="noreferrer">
          Ir a QMap
        </a>
      </p>
      <ul>
        <li>
          Diseñé y desarrollé una aplicación web completa desde cero para la
          visualización interactiva de <strong>catastros</strong> en la
          Universidad Nacional del Altiplano, optimizando la accesibilidad y
          gestión de datos geoespaciales (GIS).
        </li>
        <li>
          Implementé una base de datos robusta utilizando{" "}
          <strong>PostgreSQL</strong> con extensiones GIS (PostGIS) para
          almacenar, consultar y procesar datos geoespaciales de forma
          eficiente.
        </li>
        <li>
          Construí un backend escalable utilizando <strong>Express.js</strong>{" "}
          para gestionar la API RESTful, permitiendo una comunicación rápida y
          segura entre el cliente y el servidor.
        </li>
        <li>
          Desarrollé una interfaz de usuario moderna e intuitiva con{" "}
          <strong>React</strong>, asegurando una experiencia de usuario fluida
          y optimizada para distintos dispositivos.
        </li>
        <li>
          Implementé funcionalidades avanzadas como la visualización dinámica
          de mapas, búsqueda de catastros por ubicación y la interacción en
          tiempo real con datos geoespaciales.
        </li>
        <li>
          Aseguré la seguridad y el rendimiento de la aplicación mediante el
          uso de técnicas de optimización y pruebas exhaustivas en todas las
          capas del sistema.
        </li>
        <li>
          Documenté el proyecto detalladamente para facilitar su mantenimiento
          y futuras actualizaciones, asegurando su usabilidad a largo plazo
          por parte de la universidad.
        </li>
      </ul>
      <TechStack
        items={[
          { name: "React", icon: <CustomReactIcon /> },
          { name: "TypeScript", icon: <CustomTypescriptIcon /> },
          { name: "GitHub", icon: <CustomGithubIcon /> },
          { name: "PostgreSQL", icon: <CustomPostgreSqlIcon /> },
          { name: "Node.js", icon: <CustomNodeJSIcon /> },
        ]}
      />
    </div>
  );
};

export default Exp3;
