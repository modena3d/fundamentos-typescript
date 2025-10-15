let usuario1 = {
  id: 216,
  nome: "Rafael Silva",
  email: "rafa.silva@abcmail.com.br",
  senha: "$2a$12$wqGTI9W7f3x9M8gGiIW5vuXCOsZqhoQCy6smd7EU4LC5iaBHClUGi",
  status: "ativo",
};

console.log(usuario1.status);

let usuario2 = {
  primeiroNome: "João",
  ultimoNome: "Pereira",
  email: "joao.p@empresa.com.br",
  ativo: true,
};

console.log(usuario2.primeiroNome);


let testeUsuario = {
  id2: null,
  nome2: "",
  email2: "",
  senha2: "",
  status2: ""
}

let nomeOk: string = "Henrique";
testeUsuario.nome2 = nomeOk;

console.log(testeUsuario.nome2);

