function saudacao() {
    console.log("Olá"); // Uso Básico de Função
  }
  saudacao();

  console.log ("____________________________")

  /////////////////////////////////////////////////

  const saudacao = () => {
    console.log("Olá"); // Uso Básico de Função com Arrow Function
}
saudacao();

console.log ("____________________________")

/////////////////////////////////////////////////

const pessoa = { 
    nome: "Claudio",
    falar: function() {
        console.log("Olá"); // Uso Básico de Função dentro de um Objeto
    }
};
pessoa.falar();

console.log ("____________________________")

/////////////////////////////////////////////////

function saudacao(nome, callback, tempo) {
    console.log("Olá " + nome); // Uso de Função com Callback e Tempo
  
    setTimeout(callback, tempo);
  }
  
  function final() {
      console.log("Terminou!");
    
  }
  
  saudacao("João",() => {
    console.log("Terminou!");
  
}, 2000);

  
