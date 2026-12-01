import  {createSlice} from '@reduxjs/toolkit'

 const categoryState = {
        searchTerm:"",
        parentFilter:"all",
        dropdownFilter:"all",
        headingFilter:"all",
        sortBy:"az"
    }

 const categoryFilterSlice = createSlice({
        name:"categoryFilter",
        initialState:categoryState,
        reducers:{
            setsearchTerm: (state , action)=>{
                state.searchTerm = action.payload
            },
            setparentFilter:(state , action)=>{
                state.parentFilter = action.payload
            },
            setdropdownFilter:(state , action)=>{
                state.dropdownFilter = action.payload
            },
            setheadingFilter:(state , action)=>{
                state.headingFilter = action.payload
            },
            setsortBy:(state , action)=>{
                state.sortBy = action.payload
            },
            resetFilters: () => categoryState
        }
    }
    )

export const {setsearchTerm , setparentFilter , setdropdownFilter , setheadingFilter , setsortBy , resetFilters} = categoryFilterSlice.actions
export default categoryFilterSlice.reducer