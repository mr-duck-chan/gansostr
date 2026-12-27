import english from "../../../../../infoToShow/english.json";
import { UseContextMainPage } from "../../../Context/ContextMainPage";
export default function Exp7() {
  const { t, language } = UseContextMainPage();
  return (
    <div>
      <p className="modal-meta">
        <strong>Consorcio Ecomas S.A.C. · {t("Remoto", "Remote")}</strong>
        <span>{t("Marzo – junio de 2026", english.exp7.period)}</span>
      </p>
      {language === "en" ? (
        <ul>
          <li>I set up <strong>Beszel and Uptime Kuma</strong> on a dedicated VPS to monitor server health and service availability.</li>
          <li>I built n8n workflows to process and translate alerts before sending them to Telegram.</li>
          <li>I scheduled nightly transfers from DigitalOcean Spaces to Amazon S3 using rclone.</li>
          <li>I automated database backups with scripts and Dokploy and <strong>verified recovery</strong> by restoring them.</li>
        </ul>
      ) : (
        <ul>
          <li>Configuré <strong>Beszel y Uptime Kuma</strong> en un VPS independiente para observar el estado de los servidores y detectar interrupciones de servicio.</li>
          <li>Creé flujos en n8n para procesar y traducir las alertas antes de enviarlas por Telegram.</li>
          <li>Programé transferencias nocturnas de DigitalOcean Spaces a AWS S3 con rclone.</li>
          <li>Automaticé el respaldo de bases de datos con scripts y Dokploy. Verifiqué la recuperación mediante <strong>pruebas de restauración</strong>.</li>
        </ul>
      )}
    </div>
  );
}
