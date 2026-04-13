import { useState } from "react";
import API from "../api";

function LeadForm({refreshLeads}){

 const [formData,setFormData] = useState({
  name:"",
  email:"",
  phone:"",
  source:""
 });

 const handleChange = (e)=>{
  setFormData({
   ...formData,
   [e.target.name]:e.target.value
  });
 };

 const handleSubmit = async(e)=>{
  e.preventDefault();

  if(!formData.name || !formData.email || !formData.phone || !formData.source){
   alert("Fill required fields");
   return;
  }

  await API.post("/leads",formData);

  setFormData({
   name:"",
   email:"",
   phone:"",
   source:""
  });

  refreshLeads();
 };

 return(

  <form onSubmit={handleSubmit}>

   <input name="name" placeholder="Name" onChange={handleChange} value={formData.name} />

   <input name="email" placeholder="Email" onChange={handleChange} value={formData.email} />

   <input name="phone" placeholder="Phone" onChange={handleChange} value={formData.phone} />

   <input name="source" placeholder="Source" onChange={handleChange} value={formData.source} />

   <button>Add Lead</button>

  </form>

 );

}

export default LeadForm;