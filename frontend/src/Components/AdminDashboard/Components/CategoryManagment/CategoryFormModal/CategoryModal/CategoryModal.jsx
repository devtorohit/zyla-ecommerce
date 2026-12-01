import React, { useState } from 'react'
import API from "../../../../../../API/api"
import CategoryForm from "../CategoryForm/CategoryForm";
import "../CategoryModal/CategoryModal.css";


const CategoryModal = ({ onClose, onSuccess, flatCategories , dropdownerror }) => {

    const [isClosing, setisClosing] = useState(false)

    const handleClose = () => {
        setisClosing(true)
    }

    const handleAnimationEnd = () => {
        if (isClosing) {
            onClose()
        }
    }

    const handleCreate = async (formData) => {
        try {
            const res = await API.post("/category/v1/create", formData);

            if (res.data?.success) {
                await onSuccess();
                return res.data;
            }

            throw new Error( res.data?.message || "Failed to create category" );

        } catch (error) {
            const errorMessage = error.response?.data?.message || "Failed to create category";
            throw new Error(errorMessage)
        }
    };
    return (
        <div className='category-modal-overlay'>
            <div className={`category-modal ${isClosing ? "closing" : ""}`} onAnimationEnd={handleAnimationEnd}>
                <button onClick={handleClose} className="category-modal-close">
                    <i className="ri-close-line"></i>
                </button>
                <CategoryForm
                    mode="create"
                    initialData={null}
                    flatCategories={flatCategories}
                    onSubmit={handleCreate}
                    dropdownerror={dropdownerror}
                />
            </div>
        </div>
    )
}

export default CategoryModal