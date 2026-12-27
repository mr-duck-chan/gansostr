import { CustomCupyIcon, CustomFlaskIcon, CustomGithubIcon, CustomNumpyIcon, CustomOpenCVIcon, CustomPythonIcon, CustomPytorchIcon, CustomReactIcon, CustomRedisIcon, CustomTornadoIcon } from "../../../icons/IconsAll";
import { ModalCarousel, TechStack } from "./ModalContent";
import Img1 from "./exp1_assets/Login.webp";
import Img2 from "./exp1_assets/Dashboard.webp";
import Img3 from "./exp1_assets/FacialRecognition.webp";

const Exp1 = () => {
  return (
    <div>
      <p className="modal-lead">
        Mis funciones en estas prácticas fueron desde el mantenimiento de
        aplicaciones web hasta la creación de sistemas de Inteligencia
        Artificial.
      </p>
      <p className="modal-meta">
        <strong>OTI - UNAP</strong>
        <span>Agosto 2024 - Diciembre 2024</span>
      </p>
      <ModalCarousel
        images={[
          {
            src: Img1,
            alt: "Formulario de inicio de sesión con usuario y contraseña",
          },
          {
            src: Img2,
            alt: "Panel de monitoreo con usuarios activos, uso de CPU y RAM y gráficos históricos",
          },
          {
            src: Img3,
            alt: "Detección facial en vivo con recuadro verde y confianza del 97 % sobre el rostro de una persona",
          },
        ]}
      />
      <ul>
        <li>
          Desarrollé un sistema avanzado de{" "}
          <strong>detección e identificación facial</strong> utilizando{" "}
          <strong>PyTorch</strong> y <strong>Python</strong>, diseñado para
          optimizar procesos de autenticación en la Universidad Nacional del
          Altiplano.
        </li>
        <li>
          Implementé y entrené modelos de reconocimiento facial, logrando un
          alto nivel de precisión incluso en entornos con iluminación variable
          y fondos complejos.
        </li>
        <li>
          Diseñé flujos de procesamiento para la integración del sistema con
          el comedor universitario, permitiendo la identificación automatizada
          de estudiantes al ingresar, mejorando la seguridad y la eficiencia
          del servicio.
        </li>
        <li>
          Realicé pruebas exhaustivas del sistema en escenarios reales,
          identificando y solucionando problemas relacionados con la calidad
          de las imágenes y el tiempo de respuesta.
        </li>
        <li>
          Documenté todo el proceso técnico, incluyendo la preparación de
          datos, entrenamiento de modelos, implementación y pruebas, para
          garantizar que el sistema pueda ser replicado o actualizado en el
          futuro.
        </li>
        <li>
          Brindé soporte técnico al personal administrativo del comedor
          universitario, asegurando la correcta operación del sistema durante
          el período de prueba.
        </li>
        <li>
          Colaboré con otros miembros del equipo de la OTI para identificar
          oportunidades de mejora e implementar optimizaciones basadas en el
          feedback recibido durante el período de prueba.
        </li>
      </ul>
      <TechStack
        items={[
          { name: "Python", icon: <CustomPythonIcon /> },
          { name: "React", icon: <CustomReactIcon /> },
          { name: "Flask", icon: <CustomFlaskIcon /> },
          { name: "PyTorch", icon: <CustomPytorchIcon /> },
          { name: "Tornado", icon: <CustomTornadoIcon /> },
          { name: "OpenCV", icon: <CustomOpenCVIcon /> },
          { name: "CuPy", icon: <CustomCupyIcon /> },
          { name: "NumPy", icon: <CustomNumpyIcon /> },
          { name: "Redis", icon: <CustomRedisIcon /> },
          { name: "GitHub", icon: <CustomGithubIcon /> },
        ]}
      />
    </div>
  );
};

export default Exp1;
