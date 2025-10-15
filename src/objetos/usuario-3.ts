import { StatusUsuario } from "./status-usuario";
import { Usuario } from "./usuario";

let novoUsuario: Usuario = {
  id: 111,
  nome: "Maria Gonçalves",
  // email: "sdsdsdd",
  // senha: "96515151",
  status: StatusUsuario.ATIVO,
};
let novoUsuarioPartial: Partial<Usuario> = {
  id: 111,
  status: StatusUsuario.ATIVO,
};
console.log(novoUsuario.nome);
console.log(novoUsuarioPartial.id);
