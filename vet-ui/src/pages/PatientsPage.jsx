import { Link } from 'react-router-dom';
import Card from '../components/ui/Card.jsx';
import SearchBox from '../components/ui/SearchBox.jsx';
import DataTable from '../components/ui/DataTable.jsx';
import Pagination from '../components/ui/Pagination.jsx';
import PatientFilters from '../components/patients/PatientFilters.jsx';
import { useEffect, useState } from 'react';
import { speciesHttp } from '../services/SpeciesService.jsx';
import { confirm} from 'react-confirm-alert'
import 'react-confirm-alert/style.css'
import { patientHttp } from '../services/PatientService.jsx';
import AsyncBoundary from '../components/ui/AsyncBoundary.jsx';

export default function PatientsPage() {  
  const [patients, setPatients]=useState([]);
  const [species, setSpecies]=useState([]);
  const [loading, setLoading]=useState(false);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage]= useState(1)
  const [postsPerPage, setPostsPerPage]=useState(10)
  const [search, setSearch]=useState('')
  const [selectedSpeciesId, setSelectedSpeciesID]= useState('')
  const [neuteredFilter, setNeuteredFilter]=useState('')

  const [status, setStatus]=useState('loading')

  useEffect(()=>{
    async function loadPatients(){
      try{
        setStatus('loading')
        setLoading(true);
        const patientRes = await patientHttp.getAll();
        const speciesRes = await speciesHttp.getAll();

        const patientsList = Array.isArray(patientRes)?patientRes:(patientRes?.data || patientRes?.items ||[]);
        const speciesList = Array.isArray(speciesRes)?speciesRes:(speciesRes?.data || speciesRes?.items ||[]);

        setPatients(patientsList);
        setSpecies(speciesList);
        setStatus('succeeded')
      }
      catch(err){
        setError(err)
        setStatus('failed')
      }
      finally{
        setLoading(false)
      }
    }
    loadPatients()
  }, []); 

  
  const columns = [
    { key: 'name', label: 'Name', sortable: true, render: (r) => <Link to={`/patients/${r.id}`}>{r.name}</Link> },
    { key: 'speciesId', label: 'Species', sortable: true, render: (r) => species.find((s) => s.id === r.speciesId)?.name },
    { key: 'breed', label: 'Breed', sortable: true },
    { key: 'weightKg', label: 'Weight (kg)', sortable: true },
    { key: 'neutered', label: 'Neutered', sortable: true, render: (r) => (r.neutered ? 'Yes' : 'No') },
  ];

  const safePatients = Array.isArray(patients) ? patients : [];

  const query = search.trim().toLowerCase()
  const filteredPatients = safePatients.filter((patient)=>{
    const matchesSearch = !query ||[patient.name, patient.breed].some((val)=>String(val??'').toLowerCase().includes(query));

    const matchesSpecies = !selectedSpeciesId || String(patient.speciesId) === String(selectedSpeciesId);

    const matchesNeutered = !neuteredFilter ||String(patient.neutered) === String(neuteredFilter);

    return matchesSearch && matchesSpecies && matchesNeutered;
  });

  const totalPages = Math.max(1, Math.ceil(filteredPatients.length / postsPerPage));

  const lastPostIndex = currentPage * postsPerPage;
  const firstPostIndex = lastPostIndex - postsPerPage;

  const rows = filteredPatients.slice(firstPostIndex, lastPostIndex);

  async function handleDelete(patientId){
    // confirm alert - https://www.npmjs.com/package/react-confirm-alert
    try{
      if(await confirm({title:"Delete this patient?", message:"This action cannot be undone", tone:'danger'})){
        await patientHttp.delete(patientId)
        setPatients((prev=>prev.filter(p=>p.id!==patientId)))
    }}
    catch(err){
      setError(err)
    }

  }

  return (
    <>
      <div className="page__head">
        <h1>Patients</h1>
        <Link to="/patients/new" className="btn">Add patient</Link>
      </div>

      <Card>
        <div className="toolbar">
          <SearchBox value={search} onChange={(newText)=>{
            setSearch(newText);
            setCurrentPage(1)
          }} label="Search patients" placeholder="Name, breed, chip" />
          <PatientFilters species={species} speciesId={selectedSpeciesId} neutered={neuteredFilter} onSpeciesChange={(id)=>{
            setSelectedSpeciesID(id)
            setCurrentPage(1)
          }} onNeuteredChange={(neutered)=>{
            setNeuteredFilter(neutered)
            setCurrentPage(1)
          }} onReset={() =>{
            setSearch('')
            setSelectedSpeciesID('')
            setNeuteredFilter('')
            setCurrentPage(1)
          }} />
        </div>
        <AsyncBoundary status={status} error={error} >
          <DataTable
            columns={columns}
            rows={rows}
            sort={{ key: 'name', direction: 'asc' }}
            onSort={() => {}}
            renderActions={(row) => (
              <>
                <Link to={`/patients/${row.id}/edit`} className="btn btn--ghost green">Edit</Link>
                <button type="button" className="btn btn--ghost red" onClick={()=>handleDelete(row.id)}>Delete</button>
              </>
            )}
          />
          <Pagination page={currentPage} pages={totalPages} pageSize={postsPerPage} onPageChange={(newPage)=>setCurrentPage(newPage)} onPageSizeChange={(newSize)=>{
            setPostsPerPage(newSize);
            setCurrentPage(1);
          }} />
      </AsyncBoundary>

      </Card>
    </>
  );
}

