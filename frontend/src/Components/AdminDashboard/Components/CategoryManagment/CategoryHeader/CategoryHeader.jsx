import React from 'react'
import "./CategoryHeader.css"
const CategoryHeader = ({onAddCategory}) => {
    return (
        <div className='category-header'>
            <div className='category-header-content'>
                <h1 className='category-header-title'>categories</h1>
                <p className='category-header-desc'>Manage your product categories,
                    hierarchy and navigation structure.</p>
            </div>
            <button className='category-header-add-btn' onClick={onAddCategory}>Add Category</button>
        </div>
    )
}

export default CategoryHeader