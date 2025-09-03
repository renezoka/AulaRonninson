const express = require('express')

const app = express()

let customer = [
    {id : 1, name : 'renepimba', email : 'arromba1gmail.com'},
    {id : 2, name : 'renejobs', email : 'arromba2gmail.com'},
    {id : 3, name : 'renebosta', email : 'arromba3gmail.com'}
]

const hello = (req,res)=>{
    let nome = 'renepimba'
}
app.get('/:id',(req,res)=>{
    let nome = req.params.id;
    res.send(
        '<h1>Hello world '+ nome +'</h1>'
    )
app.get('/clientes',(req,res)=>{
    res.json = (customer)
}),

app.get('/clientes/:nome',(req,res)=>{
    let nome = req.params.nome
    const custumer = customer.find(cust=>cust.name === nome)
    let status = customer ? 200 : 404
        if(customer){
            res.status(sts).json(customer)
        }else{
            res.status(sts).send('Customer not found')
            
        }
}),

app.listen(2000, ()=>{
    console.log('O servidor esta funcionando na porta')
})
})
