## Pré-requisitos
-Node_modules instalado
## ids
-const tarefas = [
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
## POST Criar
-app.post("/tarefas", (req, res) => {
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
## DELETE
-// DELETE
app.delete("/tarefas/:id", (req, res) => {
    const index = tarefas.findIndex(t => t.id == req.params.id)

    if (index === -1) {
        return res.status(404).json({ erro: "Tarefa não encontrada" })
    }

    tarefas.splice(index, 1)

    res.status(204).send()
})
