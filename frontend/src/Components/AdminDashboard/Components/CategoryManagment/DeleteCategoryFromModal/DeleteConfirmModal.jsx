import React from 'react'
import "./DeleteConfirmModal.css"
const DeleteConfirmModal = ({categoryName , onClose , onConfirm}) => {
    return (
        <div className="delete-modal-overlay">

            <div className="delete-confirm-modal">

                <h2>Delete Category</h2>

                <p>
                    Are you sure you want to delete{" "}
                    <strong>"{categoryName}"</strong>?
                </p>

                <p className="delete-warning">
                    This action cannot be undone.
                </p>

                <div className="delete-modal-actions">
                    <button
                        className="cancel-delete-btn"
                        onClick={onClose}
                    >
                        Cancel
                    </button>

                    <button
                        className="confirm-delete-btn"
                        onClick={onConfirm}
                    >
                        Confirm
                    </button>
                </div>

            </div>

        </div>
    )
}

export default DeleteConfirmModal