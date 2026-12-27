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
        <li>Coordiné al equipo que recopiló las coordenadas de las facultades de la Universidad Nacional del Altiplano.</li>
        <li>Organicé los datos geográficos en <strong>PostgreSQL con PostGIS</strong> y desarrollé una API REST con Node.js y Express para consultarlos.</li>
        <li>Construí el mapa interactivo con React para buscar predios por ubicación y consultar su información catastral.</li>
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
