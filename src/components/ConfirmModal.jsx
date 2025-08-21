// src/components/ConfirmModal.jsx
import { useEffect, useRef } from "react";
import Modal from "bootstrap/js/dist/modal"; // ✅ import langsung

const ConfirmModal = ({
  show,
  title = "Confirm",
  body,
  onCancel,
  onConfirm,
}) => {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;
    // Aman untuk HMR/StrictMode
    const modal = Modal.getOrCreateInstance(ref.current, { backdrop: "static" });
    show ? modal.show() : modal.hide();
    // optional cleanup:
    // return () => modal.dispose();
  }, [show]);

  return (
    <div className="modal" tabIndex="-1" ref={ref}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">{title}</h5>
            <button type="button" className="btn-close" onClick={onCancel}></button>
          </div>
          <div className="modal-body">
            <p className="m-0">{body}</p>
          </div>
          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={onCancel}>Cancel</button>
            <button className="btn btn-danger" onClick={onConfirm}>Delete</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
