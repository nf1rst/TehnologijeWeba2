import { useState } from "react";
import {paginate } from "../logic/Paginate.jsx";

export function usePagination(filteredList=[]){
    const[page, setPage]=useState(1)
    const[postsPerPage, setPostsPerPage]=useState(10)

    const {rows, pages} = paginate(filteredList, page, postsPerPage)

    function setPageSize(size){
        setPostsPerPage(size)
        setPage(1)
    }
    function resetPage(){
        setPage(1)
    }
    return{rows, page, pages, postsPerPage, setPage, setPageSize, resetPage}
}