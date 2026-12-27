import React, { useState } from "react";
import { Modal } from "antd";
import { CloseOutlined, CompressOutlined, ExpandAltOutlined } from "@ant-design/icons";
import { UseContextMainPage } from "../../Context/ContextMainPage";
import "./ModalFix.css";
import { ListComponents } from "./components/ListComponents";
import AllTreeV2Json from "../../../../infoToShow/AllTreev2.json";

const ModalShow: React.FC = () => {
  const { modalOpen, setModalOpen, idComponent } = UseContextMainPage();
  const [fullScreen, setFullScreen] = useState(false);
  const dict_nodes_description: { [key: string]: { summary: string } } = AllTreeV2Json.NodesDescription;
  const title = dict_nodes_description[idComponent]?.summary ?? "Detalle";
  const content = ListComponents[idComponent] ?? (
    <p>No hay información disponible para este elemento.</p>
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
          aria-label={fullScreen ? "Salir de pantalla completa" : "Pantalla completa"}
          aria-pressed={fullScreen}
          title={fullScreen ? "Salir de pantalla completa" : "Pantalla completa"}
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
          aria-label="Cerrar"
          title="Cerrar"
        >
          <CloseOutlined aria-hidden="true" />
        </button>
      </div>
      <div className="modal-content">{content}</div>
    </Modal>
  );
};

export default ModalShow;
