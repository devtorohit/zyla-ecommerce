import React from 'react'
import "./CategoryToolbar.css"
import {useSelector} from "react-redux"
import { useDispatch } from 'react-redux'
import { setsearchTerm , setheadingFilter , setsortBy , setdropdownFilter ,setparentFilter , resetFilters } from '../../../../../Redux/Feature/Catgeory/CategoryFilterSlice'
export const CategoryToolbar = () => {
    const dispatch = useDispatch()
    const filters = useSelector((state) => state.categoryFilter)

    const handleParentFilter = (e)=>{
        dispatch(setparentFilter(e.target.value))
    }

    const handlesearchFilter = (e)=>{
        dispatch(setsearchTerm(e.target.value))
    }

    const handledropdownfilter = (e)=>{
        dispatch(setdropdownFilter(e.target.value))
    }

    const handleheadingFilter = (e)=>{
        dispatch(setheadingFilter(e.target.value))
    }

    const handlesortyByFilter = (e)=>{
        dispatch(setsortBy(e.target.value))
    }

    const handleClearFilter = ()=>{
        dispatch(resetFilters())
    }
    return (
        <section className='category-toolbar'>
            <div className='category-search'>
                <i className='ri-search-line'></i>
                <input type="text" placeholder='Search Categories' value={filters.searchTerm} onChange={handlesearchFilter} />
                <kbd>Ctrl K</kbd>
            </div>

            <div className='category-toolbar-filters'>

                <div className='category-filter'>
                    <label htmlFor="parentFilter">Parent Catgeory</label>
                    <select id="parentFilter" value={filters.parentFilter} onChange={handleParentFilter}>
                        <option value="all">All Categories</option>
                        <option value="root">Root Categories</option>
                    </select>
                </div>

                <div className='category-filter'>
                    <label htmlFor="dropdownFilter">Dropdown Menu</label>
                    <select id="dropdownFilter" value={filters.dropdownFilter} onChange={handledropdownfilter}>
                        <option value="all">All</option>
                        <option value="yes">Enabled</option>
                        <option value="no">Disabled</option>
                    </select>
                </div>

                <div className='category-filter'>
                    <label htmlFor="headingFilter"> Section Heading</label>
                    <select id="headingFilter" value={filters.headingFilter} onChange={handleheadingFilter}>
                        <option value="all">All</option>
                        <option value="yes">Heading</option>
                        <option value="no">Non-Heading</option>
                    </select>
                </div>

                <div className='category-filter'>
                    <label htmlFor="sortCategories">Sort By</label>
                    <select id="sortCategories"value={filters.sortBy} onChange={handlesortyByFilter}>
                        <option value="az">A-Z</option>
                        <option value="za">Z-A</option>
                    </select>
                </div>

                <button type="button" className="category-clear-filters" onClick={handleClearFilter} >
                    <i className="ri-refresh-line"></i> Clear Filters
                </button>

            </div>

        </section>
    )
}
