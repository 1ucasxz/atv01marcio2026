import express from 'express'

const app = express()
const port = 3000

app.get('/', (req, res) => {
    res.json({ message: 'Contrate olucas_barboza pelo instagram' })
})

app.listen(port, () => {
    console.log(`Server running on port ${port}`)
})
