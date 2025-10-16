function calcularTempo() {
  const valorInserido = parseFloat(document.getElementById('valor').value);
  
  let tempo = 0;
  let troco = 0;

  if (valorInserido >= 3) {
    tempo = 120;
    troco = valorInserido - 3;
  } else if (valorInserido >= 1.75) {
    tempo = 60;
    troco = valorInserido - 1.75;
  } else if (valorInserido >= 1) {
    tempo = 30;
    troco = valorInserido - 1;
  } else {
    document.getElementById('mensagem').innerHTML = "Valor inserido insuficiente";
  }

  if (tempo > 0) {
    document.getElementById('mensagem').innerHTML = `Tempo de estacionamento: ${tempo} minutos`;
  }

  if (troco > 0) {
    document.getElementById('troco').innerHTML = `Troco: R$ ${troco.toFixed(2)}`;
  }
}
