function calcularRank(vitorias, derrotas){
    const saldoVitorias = vitorias - derrotas;
    let nivel;

    if(vitorias < 10){
        nivel = "ferro";
    }    else if (vitorias >= 11 && vitorias <=20){
        nivel = "bronze";
    }   else if (vitorias >= 21 && vitorias <=50){
        nivel = "prata";
    }   else if (vitorias >= 51 && vitorias <=80){
        nivel = "ouro";
    }   else if (vitorias >= 81 && vitorias <=90){
        nivel = "diamante";
    }   else if (vitorias >= 91 && vitorias <=100){
        nivel = "imortal";
    }
    return { saldoVitorias, nivel};
}

    const jogadores = [
        { nome: "Herói 1", vitorias : 5, derrotas: 3 },
        { nome: "Herói 2", vitorias : 20, derrotas: 5 },
        { nome: "Herói 3", vitorias : 45, derrotas: 10 },]

        for (let i = 0; i < jogadores.length; i++) {
            const jogadorAtual = jogadores[i];

            const resultado = calcularRank(jogadorAtual.vitorias, jogadorAtual.derrotas);

            console.log(`${jogadorAtual.nome} - O Herói tem de saldo de **${resultado.saldoVitorias}** está no nível de **${resultado.nivel}**`);
        }