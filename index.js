const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

    rl.question("Digite o nome do herói: ", (NomeHeroi) => {
    rl.question("Digite o XP do herói: ", (XpHeroi) => {

        let XP = Number(XpHeroi);
        let nome = String(NomeHeroi);

        XpHeroi = Number(XpHeroi); // converte para número


        if (XpHeroi < 1000) {
            console.log("ferro");
            
        } else if (XpHeroi >= 1001 && XpHeroi <= 2000) {
            console.log("bronze");
        } else if (XpHeroi >= 2001 && XpHeroi <= 5000) {
            console.log("prata");
        } else if (XpHeroi >= 5001 && XpHeroi <= 7000) {
            console.log("ouro");
        } else if (XpHeroi >= 7001 && XpHeroi <= 8000) {
            console.log("platina");
        } else if (XpHeroi >= 8001 && XpHeroi <= 9000) {
            console.log("ascendente");
        } else if (XpHeroi >= 9001 && XpHeroi <= 1000) {
            console.log("imortal");
        } else if (XpHeroi >= 10001) {
            console.log("radiante");
        }

        console.log(`O herói ${NomeHeroi} possui ${XpHeroi} de XP.`);

        rl.close();
    });
});