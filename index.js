const express = require("express")
const app = express()
const cors = require('cors')

app.use(express.json())
app.use(cors())

const tarefas = [
    {
        id: 1,
        título: "Painting",
        descrição: "DC-T728",
        status: "CONCLUIDA"
    },
    {
        id: 2,
        título: "Interior Design",
        descrição: "DC-T726",
        status: "EM_ANDAMENTO"
    },
    {
        id: 3,
        título: "Electrical Walk-through",
        descrição: "DC-T721",
        status: "PENDENTE"
    }
]

// GET todas
app.get("/tarefas", (req, res) => {
    res.json(tarefas)
})

// GET por ID
app.get("/tarefas/:id", (req, res) => {
    const tarefa = tarefas.find(t => t.id == req.params.id)

    if (!tarefa) {
        return res.status(404).json({ erro: "Tarefa não encontrada" })
    }

    res.json(tarefa)
})

// POST criar
app.post("/tarefas", (req, res) => {
    const { título, descricao, status } = req.body

    if (!título) {
        return res.status(400).json({ erro: "Título é obrigatório" })
    }

    const novoId = tarefas.length > 0 
    ? Math.max(...tarefas.map(t => t.id)) + 1: 1

    const novaTarefa = {
        id: novoId,
        título,
        descricao,
        status: status || "PENDENTE"
    }

    tarefas.push(novaTarefa)

    res.status(201).json(novaTarefa)

// Status Validos
    const statusValidos = ["PENDENTE", "EM_ANDAMENTO", "CONCLUIDA"]

if (status && !statusValidos.includes(status)) {
    return res.status(400).json({ erro: "Status inválido" })
}
})

// PUT atualizar
app.put("/tarefas/:id", (req, res) => {
    const tarefa = tarefas.find(t => t.id == req.params.id)

    if (!tarefa) {
        return res.status(404).json({ erro: "Tarefa não encontrada" })
    }

    if (tarefa.status === "CONCLUIDA") {
        return res.status(400).json({ erro: "Não pode alterar status de tarefas concluídas" })
    }

    const { título, descricao, status } = req.body

    if (status === "CONCLUIDA" && tarefa.status === "CONCLUIDA") {
        return res.status(400).json({ erro: "Tarefa já está concluída" })
    }

    tarefa.titulo = título ?? tarefa.titulo
    tarefa.descricao = descricao ?? tarefa.descricao
    tarefa.status = status ?? tarefa.status

    res.json(tarefa)
})

// DELETE
app.delete("/tarefas/:id", (req, res) => {
    const index = tarefas.findIndex(t => t.id == req.params.id)

    if (index === -1) {
        return res.status(404).json({ erro: "Tarefa não encontrada" })
    }

    tarefas.splice(index, 1)

    res.status(204).send()
})

// servidor
app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000")
})