import React, { useState } from "react";
import { Modal } from "antd";
import { CloseOutlined, CompressOutlined, ExpandAltOutlined } from "@ant-design/icons";
import { UseContextMainPage } from "../../Context/ContextMainPage";
import "./ModalFix.css";
import { ListComponents } from "./components/ListComponents";
import { localizedNodes } from "../Explorer/portfolioData";

const ModalShow: React.FC = () => {
  const { modalOpen, setModalOpen, idComponent, t, language } = UseContextMainPage();
  const [fullScreen, setFullScreen] = useState(false);
  const title = localizedNodes[language].get(idComponent)?.name ?? t("Detalle", "Details");
  const screenLabel = fullScreen ? t("Salir de pantalla completa", "Exit full screen") : t("Pantalla completa", "Full screen");
  const content = ListComponents[idComponent] ?? (
    <p>{t("No hay información disponible para este elemento.", "No information available for this item.")}</p>
  );
  const handleClose = () => setModalOpen(false);

  return (
    <Modal
      title={title}
      centered
      open={modalOpen}
      onCancel={handleClose}
      footer={null}
      closable={false}
      destroyOnClose
      width={760}
      className={`glass-modal ${fullScreen ? "modalFullScreen" : ""}`}
      afterClose={() => setFullScreen(false)}
    >
      <div className="modal-toolbar">
        <button
          type="button"
          className="modal-icon-button"
          onClick={() => setFullScreen((prev) => !prev)}
          aria-label={screenLabel}
          aria-pressed={fullScreen}
          title={screenLabel}
        >
          {fullScreen ? (
            <CompressOutlined aria-hidden="true" />
          ) : (
            <ExpandAltOutlined aria-hidden="true" />
          )}
        </button>
        <button
          type="button"
          className="modal-icon-button"
          onClick={handleClose}
          aria-label={t("Cerrar", "Close")}
          title={t("Cerrar", "Close")}
        >
          <CloseOutlined aria-hidden="true" />
        </button>
      </div>
      <div className="modal-content">{content}</div>
    </Modal>
  );
};

export default ModalShow;
