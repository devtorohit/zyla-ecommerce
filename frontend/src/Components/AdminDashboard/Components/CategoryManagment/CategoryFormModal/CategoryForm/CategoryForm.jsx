import React, { useEffect, useState, useRef } from "react";
import "./CategoryForm.css";

const CategoryForm = ({
    initialData,
    mode = "create",
    onSubmit,
    flatCategories,
    dropdwonerror
}) => {

    const [formData, setFormData] = useState({
        name: "",
        parentId: "",
        isHeading: false,
        hasdropDown: false
    });

    const [fieldError, setfieldError] = useState('')
    const [statusMessage, setStatusMessage] = useState({
        msg: "",
        type: ""
    });
    const timerRef = useRef(null);

    const statusAlert = (type, msg, duration = 4000) => {
        if (timerRef.current) {
            clearTimeout(timerRef.current);
        }
        setStatusMessage({
            type,
            msg
        });
        timerRef.current = setTimeout(() => {
            setStatusMessage({
                type: "",
                msg: ""
            });
        }, duration);
    };

    const handleChange = (e) => {
        const { name, type, value, checked } = e.target

        if (name === "name" && fieldError) {
            setfieldError('')
        }

        if (statusMessage.msg) {
            setStatusMessage({ type: '', msg: '' });
        }
        setFormData(prev => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }))

    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.name.trim()) {
            setfieldError('Category Title is required');
            statusAlert('error', 'Please fill in the required Category Title.');
            return
        }

        try {
            const response = await onSubmit(formData)
            statusAlert("success", response?.message || (mode === "edit" ? "Category updated successfully!" : "Category created successfully!"))
        } catch (error) {
            statusAlert('error', error.message)
        }
    };

    useEffect(() => {
        return () => {
            if (timerRef.current) {
                clearTimeout(timerRef.current);
            }
        };
    }, []);


    useEffect(() => {
        if (mode == "edit" && initialData) {
            setFormData({
                name: initialData.name || "",
                parentId: initialData.parentId || "",
                isHeading: initialData.isHeading || false,
                hasdropDown: initialData.hasdropDown || false
            });
        }

    }, [mode, initialData]);

    useEffect(() => {
        if (dropdwonerror) {
            statusAlert('error', dropdwonerror)
        }
    }, [dropdwonerror])

    return (
        <div className="category-form-container">
            <h2 className="form-title">
                {mode === "edit"
                    ? "Edit Category"
                    : "Create Category"
                }
            </h2>
            <p className="form-subtitle">Configure system hierarchy and navigational dropdown rules</p>

            {statusMessage.msg && (
                <div className={`status-alert ${statusMessage.type}`}>
                    {statusMessage.msg}
                </div>
            )}

            <form onSubmit={handleSubmit} className="category-form">

                <div className="form-group">

                    <label htmlFor="name">
                        Category Title *
                    </label>

                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g., Electronics, Topwear, T-Shirts"
                        className={fieldError ? 'input-error' : ''}
                    />
                    {fieldError && <span className="error-text">{fieldError}</span>}
                </div>


                <div className="form-group">

                    <label htmlFor="parentId">
                        Parent Category
                    </label>

                    <select
                        id="parentId"
                        name="parentId"
                        value={formData.parentId}
                        onChange={handleChange}
                    >

                        <option value="">
                            [ Set as Top Level / Root Category ]
                        </option>
                        {flatCategories.map((cat) => (
                            <option key={cat._id} value={cat._id}>
                                {cat.name}
                            </option>
                        ))}

                    </select>

                </div>


                <div className="checkbox-group">
                    <label className="checkbox-label">
                        <input
                            type="checkbox"
                            name="hasdropDown"
                            checked={formData.hasdropDown}
                            onChange={handleChange}
                        />
                        Has Dropdown Menu
                    </label>


                    <label className="checkbox-label">
                        <input
                            type="checkbox"
                            name="isHeading"
                            checked={formData.isHeading}
                            onChange={handleChange}
                        />
                        Act as Section Heading
                    </label>
                </div>


                <button type="submit" className="btn-brand-submit">
                    {mode === "edit"
                        ? "Update Category"
                        : "Create Category"
                    }
                </button>

            </form>

        </div>
    );
};

export default CategoryForm;