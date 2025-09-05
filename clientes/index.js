const express = require('express')

const app = express()
app.use(express.json())
app.use(express.urlendcoded({extended : true}))
let customers= [
    { id: 1, name: 'Ronnison', email: 'ronnison@ronnison.com.br' },
    { id: 2, name: 'Isabelle', email: 'isab@isab.com.br' },
    { id: 3, name: 'Costinha', email: 'lacoste@costinha.com.br' },
    { id: 4, name: 'Vitor Hugo', email: 'vitor@hugo.com.br' },
]

const hello = (req,res)=>{
    let nome = 'ronnison'//req.params.id;
    res.send('<h1>Hello World! ' + nome + '</h1>');
};

const getClientes = (req,res)=>{
    res.json(customers);
}

const getClienteByName = (req,res)=>{
    let nome = req.params.nome;
    let customer = customers.find(cust => cust.name === nome);
    let sts = customer ? 200 : 404;
    if(customer) {
        res.status(sts).json(customer);
    } else {
        res.status(sts).send('Customer not found!');
    }
}

const delCliente = (req,res)=>{
    let customerId = parseInt(req.params.id)
    let index = customers.findIndex(c => c.id === customerId)
    if(index !== -1) {
        customers.splice(index, 1)
        res.status(204).send()
    } else {
        res.status(404).send("Cliente não encontrado")
    }
}

const postCliente = (req,res)=>{
    const newCustomer = req.body

    if(!newCustomer.name || !newCustomer.email) {
        return res.status(400).send("Nome e email são obrigatórios")
    }
    const newId = customers.length > 0 ? Math.max(...customers.map(c=>c.id)) + 1 : 1
    newCustomer.id = newId
    customers.push(newCustomer)
    res.status(201).json(newCustomer)
}
//ROTAS DA API
app.get('/', hello);
app.get('/clientes', getClientes)
app.get('/clientes/:nome', getClienteByName)
app.delete('/clientes/:id', delCliente)

app.listen(3000, ()=>{
    console.log('O servidor está funcionando na porta 3000')
})