const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 5000;




app.post("/leads", (req, res) => {

 const newLead = req.body;

 if(!newLead.name || !newLead.email || !newLead.phone || !newLead.source){
  return res.status(400).json({message:"All fields required"});
 }

 const leads = JSON.parse(fs.readFileSync("./data/leads.json"));

 newLead.id = Date.now();

 leads.push(newLead);

 fs.writeFileSync("./data/leads.json", JSON.stringify(leads,null,2));

 res.json({message:"Lead added successfully"});

});


app.get("/leads", (req, res) => {

 const leads = JSON.parse(fs.readFileSync("./data/leads.json"));

 const search = req.query.search;

 if(search){

  const filteredLeads = leads.filter(lead =>
   lead.name.toLowerCase().includes(search.toLowerCase()) ||
   lead.email.toLowerCase().includes(search.toLowerCase()) ||
   lead.source.toLowerCase().includes(search.toLowerCase())
  );

  return res.json(filteredLeads);
 }

 res.json(leads);

});




app.listen(PORT, () => {
 console.log(`Server running on port ${PORT}`);
});