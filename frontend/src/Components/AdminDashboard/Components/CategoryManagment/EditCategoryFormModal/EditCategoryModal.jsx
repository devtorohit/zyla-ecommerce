import React from 'react'
import "./EditCategoryModal.css";
import CategoryForm from '../CategoryFormModal/CategoryForm/CategoryForm';
import API from '../../../../../API/api';
const EditCategoryModal = ({ category, onClose, onSuccess, dropdwonerror, flatCategories }) => {

    const handleUpdate = async (formData) => {
        try {
            const res = await API.put(`/category/v1/${category._id}`, formData)

            if (res.data?.success) {
                await onSuccess()
                return res.data
            }

            throw new Error(
                res.data?.message || "Failed to update category"
            );
        } catch (error) {
            const errorMessage =
                error.response?.data?.message ||
                error.message ||
                "Failed to update category";

            throw new Error(errorMessage);
        }
    }
    return (
        <div className='edit-modal-overlay'>
            <div className='edit-category-modal'>
                <div className='edit-modal-header'>
                    <div>
                        <h2>Edit Category</h2>
                        <p>
                            Update the category information below.
                        </p>
                    </div>
                    <button
                        className="edit-modal-close"
                        onClick={onClose}
                    >
                        ×
                    </button>
                </div>
                <div className="edit-modal-body">
                    <CategoryForm
                        initialData={category}
                        mode='edit'
                        onSubmit={handleUpdate}
                        dropdwonerror={dropdwonerror}
                        flatCategories={flatCategories}
                    />
                </div>
            </div>
        </div>
    )
}

export default EditCategoryModal