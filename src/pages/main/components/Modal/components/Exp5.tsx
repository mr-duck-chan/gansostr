import english from "../../../../../infoToShow/english.json";
import { UseContextMainPage } from "../../../Context/ContextMainPage";
import {
  CustomGithubIcon,
  CustomNodeJSIcon,
  CustomReactIcon,
  CustomTypescriptIcon,
} from "../../../icons/IconsAll";
import { TechStack } from "./ModalContent";

const Exp5 = () => {
  const { t, language } = UseContextMainPage();
  return (
    <div>
      <p className="modal-meta">
        <strong>Asociación Cultural Mendel</strong>
        <span>{t("Septiembre 2025 – julio 2026", english.exp5.period)}</span>
      </p>
      {language === "en" ? (
        <ul>
          <li>I handled most of the migration of <strong>four production systems from .NET to Next.js</strong>. Three were school accounting platforms and one integrated invoicing and payments with Nubefact.</li>
          <li>I documented the legacy applications in Markdown to guide AI coding agents. We delivered changes in small increments and reviewed each pull request.</li>
          <li>I modeled SQL Server databases with Drizzle ORM and built server logic and interfaces with React and TypeScript.</li>
          <li>I built enrollment, grading, attendance, bulk messaging and document generation features, plus reusable HR, complaints and student registration forms.</li>
        </ul>
      ) : (
        <ul>
          <li>Implementé la mayor parte de la migración de <strong>cuatro sistemas de .NET a Next.js</strong>. Pasaron a producción tres plataformas contables educativas y una integración de comprobantes y pagos con Nubefact.</li>
          <li>Documenté el comportamiento de cada sistema en Markdown para guiar el desarrollo con agentes de IA. Dividí el trabajo en entregas pequeñas y revisamos los cambios mediante pull requests.</li>
          <li>Modelé las bases de SQL Server con Drizzle ORM y desarrollé la lógica del servidor y las interfaces con React y TypeScript.</li>
          <li>Implementé matrículas, calificaciones, asistencia, mensajería masiva y generación de documentos escolares. También creé formularios reutilizables para recursos humanos, reclamaciones y registro de estudiantes.</li>
        </ul>
      )}
      <TechStack
        items={[
          { name: "React", icon: <CustomReactIcon /> },
          { name: "TypeScript", icon: <CustomTypescriptIcon /> },
          { name: "Node.js", icon: <CustomNodeJSIcon /> },
          { name: "GitHub", icon: <CustomGithubIcon /> },
        ]}
      />
    </div>
  );
};

export default Exp5;
