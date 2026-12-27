export default function Exp7() {
  return (
    <div>
      <p className="modal-meta">
        <strong>Consorcio Ecomas S.A.C. · Remoto</strong>
        <span>Marzo – junio de 2026</span>
      </p>
      <ul>
        <li>Configuré <strong>Beszel y Uptime Kuma</strong> en un VPS independiente para observar el estado de los servidores y detectar interrupciones de servicio.</li>
        <li>Creé flujos en n8n para procesar y traducir las alertas antes de enviarlas por Telegram.</li>
        <li>Programé transferencias nocturnas de DigitalOcean Spaces a AWS S3 con rclone.</li>
        <li>Automaticé el respaldo de bases de datos con scripts y Dokploy. Verifiqué la recuperación mediante <strong>pruebas de restauración</strong>.</li>
      </ul>
    </div>
  );
}
