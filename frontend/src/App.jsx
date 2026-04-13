import {useState,useEffect} from "react";
import LeadForm from "./components/LeadForm";
import LeadTable from "./components/LeadTable";
import SearchBar from "./components/Searchbar";
import API from "./api";
import "./styles.css";

function App(){

 const [leads,setLeads] = useState([]);
 const [search,setSearch] = useState("");

 const fetchLeads = async()=>{

  const res = await API.get("/leads?search="+search);

  setLeads(res.data);

 };

 useEffect(()=>{
  fetchLeads();
 },[search]);

 return(

  <div>

   <h2>CRM</h2>

   <SearchBar setSearch={setSearch} />

   <LeadForm refreshLeads={fetchLeads} />

   <LeadTable leads={leads} />

  </div>

 );

}

export default App;