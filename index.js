const express = require('express')
const uuid = require('uuid')
 const port = 3000
 const app = express()
 app.use(express.json())  // avisar pro express que vai usar JSON

/* 
    - NPM RUN DEV

    - GET   - buscar informacao no back end
    - POST  -  Criar informacao no back end
    - PUT / PATCH -    Alterar/Atualizar informacao no back end
    - DELETE  -   Deletar informacao no back end

    - Middleware => INTERCEPTADOR => Tem o poder de parar ou alterar dados de requisicao
*/



const users = []

const checkUserId = (request, response, next) => {

    const { id } = request.params
    const index = users.findIndex( user => user.id === id) // caso nao encontre ele retorna -1
    if(index < 0){
        return response.status(404).json({error: "User not found"}) // caso nao encontre ele retorna um aviso negativo
    }

    request.userIndex = index // checa o id e enviar a informacao pra variavel index
    request.userID = id
    next()
}

app.get('/users',(request, response) => {  // Rota e parametros

    return response.json(users)  
}) 

// documentacao do UUID https://www.npmjs.com/package/uuid


app.post('/users',(request, response) => { 
    const { name, age } = request.body

    const user = {id:uuid.v4(),name , age} // criando usuario com ID unico universal
    
    users.push(user) // adicionando as informacoes

    return response.status(201).json(user)  // status retorna o 201 criado e as informacoes
}) 

app.put('/users/:id',checkUserId, (request, response) => {  
    
    const { name, age} = request.body
    const index = request.userIndex
    const id = request.userID
    const updatedUser = { id, name, age}

    users[index] = updatedUser

    return response.json(updatedUser)  
}) 

app.delete('/users/:id',checkUserId,(request, response) => {  
    const index = request.userIndex  // id checado com Middleware

    users.splice(index,1) // deleta o primeiro indice e para antes do indice 2

    return response.status(204).json() 
}) 


app.listen(port, () =>{     // porta
    console.log(`Server started on port ${port}`)
 })