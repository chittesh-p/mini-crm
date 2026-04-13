function LeadTable({leads}){

 return(

  <table border="1">

   <thead>
    <tr>
     <th>Name</th>
     <th>Email</th>
     <th>Phone</th>
     <th>Source</th>
    </tr>
   </thead>

   <tbody>

    {leads.map(lead=>(
     <tr key={lead.id}>
      <td>{lead.name}</td>
      <td>{lead.email}</td>
      <td>{lead.phone}</td>
      <td>{lead.source}</td>
     </tr>
    ))}

   </tbody>

  </table>

 );

}

export default LeadTable;