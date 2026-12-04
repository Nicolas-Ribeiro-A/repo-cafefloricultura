// Erro de regra de negócio: algo que o usuário pediu e o sistema não pode fazer.
// O "status" é o código HTTP que a API vai devolver.
export class ErroDeNegocio extends Error {
  constructor(mensagem, status = 409) {
    super(mensagem);
    this.status = status;
  }
}
 
export class NaoEncontrado extends ErroDeNegocio {
  constructor(mensagem = "Registro não encontrado.") {
    super(mensagem, 404);
  }
}