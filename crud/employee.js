const express = require('express');
const app= express();
app.use(express.json());
let employee = [
    { id: 101, name: "Deepshika", salary: 50000 },
    { id: 102, name: "Rohit", salary: 20000 }
];
app.get('/employee', (req, res) => {
    res.send(employee);
});
app.post('/employee', (req, res) => {
    const newEmployee = req.body;
    employee.push(newEmployee);
    res.send("New employee added successfully");
});
app.put('/employee/:id', (req, res) => {
    const emp=employee.find(e=>e.id==req.params.id);
    if(!emp){
        res.status(404).send("Employee not found");
    }else{
        emp.name=req.body.name;
        emp.salary=req.body.salary;
        res.send("Employee updated successfully");
    }
});
app.patch('/employee/:id', (req, res) => {
    const emp=employee.find(e=>e.id==req.params.id);    
    if(!emp){
        res.status(404).send("Employee not found");
    }else{  
        Object.assign(emp, req.body);
        res.send("Employee updated successfully");
    }
});
app.delete('/employee/:id', (req, res) => {
    employee=employee.filter(e=>e.id!=req.params.id);
    res.send("Employee deleted successfully");
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});