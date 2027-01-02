import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Card from '../components/ui/Card.jsx';
import SearchBox from '../components/ui/SearchBox.jsx';
import DataTable from '../components/ui/DataTable.jsx';
import Pagination from '../components/ui/Pagination.jsx';
import AsyncBoundary from '../components/ui/AsyncBoundary.jsx';
import { deleteSpecies, fetchSpecies } from '../components/store/speciesSlice.js';
import { usePagination } from '../../hooks/usePagination.jsx';

export default function SpeciesManagement(){  
  const [deleteError, setDeleteError] = useState('');
  const [search, setSearch]=useState('')

  const dispatch = useDispatch()
  const {items: species, status:speciesStatus}= useSelector((state)=>state.species)

  const { rows, page, pages, pageSize, setPage, setPageSize, resetPage }=usePagination(species)

  useEffect(()=>{
    if(speciesStatus==='idle') {
      dispatch(fetchSpecies())
    }
  },[dispatch, speciesStatus])
  
  const columns = [
    { key: 'name', label: 'Name', sortable: true, render: (r) => <Link to={`/species/${r.id}`}>{r.name}</Link> },
  ];

  const query = search.trim().toLowerCase()
  const filteredSearch = species.filter(s=>s.name.toLowerCase().includes(query))

  async function handleDelete(rowId){
    if(!window.confirm('Delete this patient? This action cannot be undone'))return;
    try{
      setDeleteError('')
      await dispatch(deleteSpecies(rowId)).unwrap()
    }
    catch(err){
      setDeleteError(err)
    }
  }
  return (
    <>
      <div className="page__head">
        <h1>Species</h1>
        <Link to="/species/new" className="btn">Add species</Link>
      </div>

      <Card>
        <div className="toolbar">
          <SearchBox value={search} onChange={(newText)=>{
            setSearch(newText);
            setCurrentPage(1)
          }} label="Search species" placeholder="Name" />
        </div>
        <AsyncBoundary status={speciesStatus === 'idle' ? 'loading' : speciesStatus} isEmpty={filteredSearch.length===0} error={deleteError}  emptyTitle='No species match' emptyHint='Try a different search or clear the boundary'>
          <DataTable
            columns={columns}
            rows={rows}
            sort={{ key: 'name', direction: 'asc' }}
            onSort={() => {}}
            renderActions={(row) => (
              <>
                <button type="button" className="btn btn--ghost red" onClick={()=>handleDelete(row.id)}>Delete</button>
              </>
            )}
          />
          <Pagination page={page} pages={pages} pageSize={pageSize} onPageChange={(newPage)=>setCurrentPage(newPage)} onPageSizeChange={(newSize)=>{
            setPageSize(newSize);
            setPage(1);
          }} />
      </AsyncBoundary>

      </Card>
    </>
  );
}
