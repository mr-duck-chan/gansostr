import english from "../../../../../infoToShow/english.json";
import { UseContextMainPage } from "../../../Context/ContextMainPage";
const Exp4 = () => {
  const { t, language } = UseContextMainPage();
  return (
    <div>
      <p className="modal-meta">
        <strong>UNAP</strong>
        <span>{t("Junio 2023 - Agosto 2023", english.exp4.period)}</span>
      </p>
      {language === "en" ? (
        <ul>
          <li>I helped plan the <strong>Statistical Sampling</strong> course for third-semester students.</li>
          <li>I prepared study guides, presentations and applied examples, and led review sessions.</li>
          <li>I helped design and grade practical exercises and exams.</li>
          <li>I mentored students as they applied sampling methods to real projects.</li>
        </ul>
      ) : (
        <ul>
          <li>
            Brindé apoyo al docente en la planificación y desarrollo del curso
            de <strong>Muestreo Estadístico</strong>, asegurando una estructura
            clara y alineada con los objetivos académicos para estudiantes de
            tercer semestre.
          </li>
          <li>
            Diseñé y elaboré material académico complementario, como guías
            prácticas, presentaciones y ejemplos aplicados, facilitando la
            comprensión de conceptos estadísticos clave.
          </li>
          <li>
            Impartí clases libres para reforzar conocimientos y resolver dudas
            específicas de los estudiantes, promoviendo un ambiente de
            aprendizaje colaborativo y dinámico.
          </li>
          <li>
            Asistí en la creación y evaluación de ejercicios prácticos y
            exámenes, garantizando la alineación con los temas tratados en clase
            y el desarrollo de habilidades analíticas.
          </li>
          <li>
            Actué como mentor para los estudiantes, orientándolos en la
            resolución de problemas y la aplicación de métodos de muestreo a
            proyectos del mundo real.
          </li>
        </ul>
      )}
    </div>
  );
};

export default Exp4;
