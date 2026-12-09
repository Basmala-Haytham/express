
const express = require('express')
const fs = require('fs')
const app = express()
app.use(express.json())


app.post('/user', (req, res) => {
    const newUser = req.body
    const users = JSON.parse(fs.readFileSync('./users.json', 'utf8'))

    for (const id in users) {
        if (users[id].email === newUser.email) {
            return res.status(409).json({ message: 'Email already exists.' })}
    }

    newUser.id = Date.now().toString()
    users[newUser.id] = newUser
    fs.writeFileSync('./users.json', JSON.stringify(users, null, 2))
    res.status(201).json({ message: 'User added successfully.' })
})




app.patch('/user/:id', (req, res) => {
    const id = req.params.id
    const users = JSON.parse(fs.readFileSync('./users.json', 'utf8'))

    for (const email in users) {
        if (users[email].id === id) {
            users[email] = { ...users[email], ...req.body }
            fs.writeFileSync('./users.json', JSON.stringify(users, null, 2))
            return res.json({ message: 'User updated successfully.' })
        }
    }
    res.status(404).json({ message: 'User ID not found.' })
})



app.delete('/user/:id', (req, res) => {
    const id = req.params.id
    const users = JSON.parse(fs.readFileSync('./users.json', 'utf8'))

    if (!users[id]) {
        return res.status(404).json({ message: 'User ID not found.' })
    }

    delete users[id]
    fs.writeFileSync('./users.json', JSON.stringify(users, null, 2))
    res.json({ message: 'User deleted successfully.' })
})



app.get('/user/getByName', (req, res) => {
    const name = req.query.name
    const users = JSON.parse(fs.readFileSync('./users.json', 'utf8'))

    for (const id in users) {
        if (users[id].name === name) {
            return res.json(users[id])
        }
    }
    res.status(404).json({ message: 'User not found.' })
})



app.get('/users', (req, res) => {
    const users = JSON.parse(fs.readFileSync('./users.json', 'utf8'))
    res.json(users)
})



app.get('/user/:id', (req, res) => {
    const id = req.params.id
    const users = JSON.parse(fs.readFileSync('./users.json', 'utf8'))

    if (!users[id]) {
        return res.status(404).json({ message: 'User ID not found.' })
    }
    res.json(users[id])
})



app.get('/users/filter', (req, res) => {
    const minAge = Number(req.query.minAge)
    const users = JSON.parse(fs.readFileSync('./users.json', 'utf8'))
    const filteredUsers = {}

    for (const id in users) {
        if (users[id].age >= minAge) {
            filteredUsers[id] = users[id]
        }
    }
    res.json(filteredUsers)
})





app.listen(3000, () => {
    console.log('Server running on port 3000')
})
