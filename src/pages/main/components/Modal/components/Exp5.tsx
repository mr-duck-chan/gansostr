import {
  CustomGithubIcon,
  CustomNodeJSIcon,
  CustomReactIcon,
  CustomTypescriptIcon,
} from "../../../icons/IconsAll";
import { TechStack } from "./ModalContent";

const Exp5 = () => {
  return (
    <div>
      <p className="modal-meta">
        <strong>Asociación Cultural Mendel</strong>
        <span>Septiembre 2025 – julio 2026</span>
      </p>
      <ul>
        <li>Implementé la mayor parte de la migración de <strong>cuatro sistemas de .NET a Next.js</strong>. Pasaron a producción tres plataformas contables educativas y una integración de comprobantes y pagos con Nubefact.</li>
        <li>Documenté el comportamiento de cada sistema en Markdown para guiar el desarrollo con agentes de IA. Dividí el trabajo en entregas pequeñas y revisamos los cambios mediante pull requests.</li>
        <li>Modelé las bases de SQL Server con Drizzle ORM y desarrollé la lógica del servidor y las interfaces con React y TypeScript.</li>
        <li>Implementé matrículas, calificaciones, asistencia, mensajería masiva y generación de documentos escolares. También creé formularios reutilizables para recursos humanos, reclamaciones y registro de estudiantes.</li>
      </ul>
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
