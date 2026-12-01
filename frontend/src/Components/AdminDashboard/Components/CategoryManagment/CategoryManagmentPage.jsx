import React, { useEffect, useState } from 'react'
import CategoryHeader from './CategoryHeader/CategoryHeader';
import CategoryModal from './CategoryFormModal/CategoryModal/CategoryModal';
import CategoryStats from './CategoryStats/CategoryStats'
import CategoryTable from './CategoryTable/CategoryTable';
import DeleteConfirmModal from './DeleteCategoryFromModal/DeleteConfirmModal';
import EditCategoryModal from './EditCategoryFormModal/EditCategoryModal';
import API from '../../../../API/api';
import { flatternCategories } from '../../../../utils/treeHelper';
import { toast } from "react-toastify"
import { CategoryToolbar } from './CategoryToolbar/CategoryToolbar';
import { useSelector } from 'react-redux';
const CategoryManagmentPage = () => {
  let [isFormOpen, setIsFormOpen] = useState(false);
  let [Categories, setCategories] = useState([]);
  let [deleteCategory, setdeleteCategory] = useState(null);
  let [editCategory, setEditCategory] = useState(null)
  let [dropdwonerror, showdropdownerror] = useState("")
  const flatCategories = flatternCategories(Categories)
  const filters = useSelector((state) => state.categoryFilter)
  const fetchCategories = async () => {
    try {
      showdropdownerror("")
      const response = await API.get("/category/v1/get-menu")
      const data = response.data.data
      setCategories(data)
    } catch (error) {
      const errorMessage = error.response?.data?.message || "Unable to load existing categories dropdown."
      showdropdownerror(errorMessage)
    }
  }

  const handleDeleteclick = (category) => {
    setdeleteCategory(category)
  }

  const handleEditClick = (category) => {
    setEditCategory(category)
  }

  const deleteCategoryAPI = async (categoryId) => {
    try {
      const res = await API.delete(`/category/v1/${categoryId}`)

      if (res.data?.success) {
        toast.success(res.data.message, {
          position: "top-center",
          theme: 'colored'
        })
        await fetchCategories()
        setdeleteCategory(null)
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || "Failed to delete category"
      toast.error(errorMessage, {
        position: 'bottom-center',
        theme: 'colored'
      })
    }
  }
  
  const FilteringCategories = () => {
    let result = flatCategories

    // 1  searchinputLogic
    if(filters.searchTerm.trim() !== ""){
      result = result.filter((catgeory) => catgeory.name.toLowerCase().includes(filters.searchTerm.trim().toLowerCase()))
    }

    if(filters.parentFilter === "root"){
      result = result.filter((category) => category.parentId === null)
    }

    if(filters.dropdownFilter === "yes"){
      result = result.filter((category) => category.hasdropDown === true)
    }
    else if(filters.dropdownFilter === "no"){
      result = result.filter((category) => category.hasdropDown === false)
    }

    if(filters.headingFilter === "yes"){
      result = result.filter((category) => category.isHeading === true)
    }
    else if(filters.headingFilter === "no"){
      result = result.filter((category) => category.isHeading === false)
    }

    if(filters.sortBy === "az"){
      result = [...result].sort((a , b) => (a.name.localeCompare(b.name)))
    }

    if(filters.sortBy === "za"){
      result = [...result].sort((a , b) => b.name.localeCompare(a.name))
    }

    return result
  }
  
  useEffect(() => {
    fetchCategories()
  }, [])

  return (
    <>
      <CategoryHeader onAddCategory={() => setIsFormOpen(true)} />

      {isFormOpen && <CategoryModal
        onClose={() => setIsFormOpen(false)}
        onSuccess={fetchCategories}
        flatCategories={flatCategories}
        dropdwonerror={dropdwonerror}
      />}

      <CategoryStats categories={Categories}></CategoryStats>

      <CategoryToolbar/>

      <CategoryTable categories={FilteringCategories()} onDelete={handleDeleteclick} onEdit={handleEditClick} />

      {deleteCategory && (
        <DeleteConfirmModal
          categoryName={deleteCategory.name}
          onClose={() => setdeleteCategory(null)}
          onConfirm={() => deleteCategoryAPI(deleteCategory._id)}
        />
      )}

      {editCategory && (
        <EditCategoryModal
          category={editCategory}
          onClose={() => setEditCategory(null)}
          onSuccess={fetchCategories}
          flatCategories={flatCategories}
          dropdwonerror={dropdwonerror}
        />
      )}

    </>
  )
}

export default CategoryManagmentPage