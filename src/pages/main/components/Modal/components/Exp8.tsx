import english from "../../../../../infoToShow/english.json";
import { UseContextMainPage } from "../../../Context/ContextMainPage";
export default function Exp8() {
  const { t, language } = UseContextMainPage();
  return (
    <div>
      <p className="modal-meta">
        <strong>FotoPayer · {t("Remoto", "Remote")}</strong>
        <span>{t("Junio de 2026 – actualidad", english.exp8.period)}</span>
      </p>
      {language === "en" ? (
        <ul>
          <li>I built and deployed an ID photo service with <strong>37 registered users</strong>. I implemented authentication, credits and payments with Next.js, TypeScript, PostgreSQL and Drizzle ORM.</li>
          <li>I integrated the Google Drive API to process individual photos or batches without permanently storing images.</li>
          <li>I combined ULFGFD running on CPU in ONNX Runtime with BiRefNet v2 on fal.ai for background removal.</li>
          <li>Median processing time was <strong>5.22 seconds</strong> across four test requests using the same image.</li>
        </ul>
      ) : (
        <ul>
          <li>Diseñé y desplegué un servicio de procesamiento de fotos institucionales con <strong>37 usuarios registrados</strong>. Implementé autenticación, créditos y pagos con Next.js, TypeScript, PostgreSQL y Drizzle ORM.</li>
          <li>Integré la API de Google Drive para procesar fotos individuales o por lotes sin almacenarlas de forma permanente.</li>
          <li>Para eliminar fondos combiné ULFGFD en CPU con ONNX Runtime y BiRefNet v2 en fal.ai.</li>
          <li>En cuatro solicitudes de prueba con la misma imagen, el tiempo mediano de procesamiento fue de <strong>5,22 segundos</strong>.</li>
        </ul>
      )}
    </div>
  );
}
