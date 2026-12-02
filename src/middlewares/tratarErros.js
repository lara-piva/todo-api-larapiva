function tratarErros(err, req, res, next) {
  console.log("ERRO:", err.code, err.message);

    // H09 — Categoria não existe ao criar/editar tarefa
  if (err.code === "ER_NO_REFERENCED_ROW_2") {
    res.status(400).json({ erro: "A categoria informada nao existe" });
    return;
  }

  // H09 — Categoria vinculada a tarefas ao tentar apagar
  if (err.code === "ER_ROW_IS_REFERENCED_2") {
    res.status(409).json({ erro: "A categoria tem tarefas e nao pode ser apagada" });
    return;
  }

  // Bônus B3 — JSON mal escrito
  if (err.type === "entity.parse.failed") {
    res.status(400).json({ erro: "O JSON enviado esta mal escrito" });
    return;
  }


  res.status(500).json({ erro: "Erro interno no servidor" });
}

module.exports = tratarErros;
