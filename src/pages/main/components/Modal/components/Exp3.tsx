import english from "../../../../../infoToShow/english.json";
import { UseContextMainPage } from "../../../Context/ContextMainPage";
import { CustomGithubIcon, CustomNodeJSIcon, CustomPostgreSqlIcon, CustomReactIcon, CustomTypescriptIcon } from "../../../icons/IconsAll";
import { ModalCarousel, TechStack } from "./ModalContent";
import Img1 from "./exp3_assets/main.webp";

const Exp3 = () => {
  const { t, language } = UseContextMainPage();
  return (
    <div>
      <p className="modal-meta">
        <strong>{t("Catastro Web, UNAP", "Campus Mapping, UNAP")}</strong>
        <span>{t("Agosto 2023 - Noviembre 2023", english.exp3.period)}</span>
      </p>
      <ModalCarousel
        images={[
          {
            src: Img1,
            alt: t("Mapa catastral de la UNAP con predios coloreados y panel de filtros", "UNAP campus map with color-coded plots and filters"),
          },
        ]}
      />
      <p className="modal-actions">
        <a href="https://qmap.vercel.app/" target="_blank" rel="noreferrer">
          {t("Ir a QMap", "Open QMap")}
        </a>
      </p>
      {language === "en" ? (
        <ul>
          <li>I coordinated fieldwork to collect the coordinates of faculty buildings at Universidad Nacional del Altiplano.</li>
          <li>I stored spatial data in <strong>PostgreSQL with PostGIS</strong> and built a REST API with Node.js and Express.</li>
          <li>I built an interactive React map to find plots by location and view campus land records.</li>
        </ul>
      ) : (
        <ul>
          <li>Coordiné al equipo que recopiló las coordenadas de las facultades de la Universidad Nacional del Altiplano.</li>
          <li>Organicé los datos geográficos en <strong>PostgreSQL con PostGIS</strong> y desarrollé una API REST con Node.js y Express para consultarlos.</li>
          <li>Construí el mapa interactivo con React para buscar predios por ubicación y consultar su información catastral.</li>
        </ul>
      )}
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
