// davi de assis cep api
function buscarCEP() {


const cep = document.getElementById("cep").value;

fetch(`https://viacep.com.br/ws/${cep}/json/`)
.then(response => response.json())
.then(data => {
  console.log(data);
  document.getElementById("bairro").innerText = data.bairro;
  document.getElementById("localidade").innerText = data.localidade;
  document.getElementById("logradouro").innerText = data.logradouro;
  document.getElementById("uf").innerText = data.uf;
})
.catch(error => console.error('Erro:', error)); 

}