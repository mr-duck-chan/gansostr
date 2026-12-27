import {
  CustomGithubIcon,
  CustomMaterialUIIcon,
  CustomMysqlIcon,
  CustomNodeJSIcon,
  CustomReactIcon,
} from "../../../icons/IconsAll";
import { ModalCarousel, TechStack } from "./ModalContent";
import Img1 from "./proy3_assets/Home.webp";
import Img2 from "./proy3_assets/Contactos.webp";
import Img3 from "./proy3_assets/Dashboard.webp";
import Img4 from "./proy3_assets/Receipts.webp";
import Img5 from "./proy3_assets/PayPal.webp";

const Proy3 = () => {
  return (
    <div>
      <p className="modal-meta">
        <strong>Stack:</strong>
        <span>React, Vite</span>
      </p>
      <ModalCarousel
        images={[
          {
            src: Img1,
            alt: "Página de inicio de UGASS con banner de agua y tarjetas de noticias",
          },
          {
            src: Img2,
            alt: "Página de contactos de UGASS con datos de contacto y formulario de mensaje",
          },
          {
            src: Img3,
            alt: "Panel privado de UGASS con accesos a recibos y gráfico de gastos",
          },
          {
            src: Img4,
            alt: "Listado de recibos de UGASS con importe, fechas y número de recibo",
          },
          {
            src: Img5,
            alt: "Ventana de pago de PayPal Sandbox para ingresar el correo del cliente",
          },
        ]}
      />
      <p className="modal-actions">
        <a
          href="https://reactviteugass.vercel.app/"
          target="_blank"
          rel="noreferrer"
        >
          Abrir React Vite Ugass
        </a>
      </p>
      <ul>
        <li>
          Desarrollé un <strong>sistema web</strong> para una empresa local de
          servicios de agua, permitiendo a los usuarios consultar recibos de
          pago y realizar pagos en línea de forma segura y eficiente.
        </li>
        <li>
          Utilicé <strong>React</strong> con <strong>Vite</strong> para
          construir una interfaz rápida, ligera y responsiva, asegurando una
          experiencia de usuario optimizada en diferentes dispositivos.
        </li>
        <li>
          Implementé una integración segura para procesar pagos en línea,
          cumpliendo con estándares de seguridad y protección de datos.
        </li>
        <li>
          Diseñé una funcionalidad intuitiva para la visualización de recibos
          históricos, facilitando a los usuarios la gestión de sus pagos.
        </li>
        <li>
          Colaboré con el equipo local para adaptar el sistema a los
          requerimientos específicos de la empresa, asegurando una solución
          personalizada y escalable.
        </li>
      </ul>
      <TechStack
        items={[
          { name: "React", icon: <CustomReactIcon /> },
          { name: "GitHub", icon: <CustomGithubIcon /> },
          { name: "Node.js", icon: <CustomNodeJSIcon /> },
          { name: "MySQL", icon: <CustomMysqlIcon /> },
          { name: "Material UI", icon: <CustomMaterialUIIcon /> },
        ]}
      />
    </div>
  );
};

export default Proy3;
