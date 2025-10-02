// algoritimo que gera um numero
let numsec = Math.floor(Math.random() * 10) + 1;
console.log(numsec);

let tentativa = 0;

//função que compara os dados obtidos e faz um retorno para o usuario
function jogo() {
   
    // Captura o valor do input e converte para número
    let palpite = parseInt(document.getElementById("palpite").value);
    tentativa++;
    console.log(palpite);
    console.log(resposta);
    document.getElementById("tentativas").innerText = `Tentativa ${tentativa}`;
   
    if(palpite == numsec) {
        document.getElementById("resposta").innerText = `Boa ganhou um pix! Com ${tentativa} tentativas`;
        document.getElementById("foto").src = "https://cdn-icons-png.flaticon.com/512/5521/5521360.png";
    } else {
        document.getElementById("resposta").innerText = "Perdeu seu pix, Tente novamente!";
        document.getElementById("palpite").value = ""; 
        document.getElementById("palpite").focus(); 
        document.getElementById("foto").src = "https://img.elo7.com.br/product/300x400/41E0210/lula-faz-o-l-feminismo.jpg"  
    }
    }
    function reiniciar() {
    numsec = Math.floor(Math.random() * 10) + 1;
    console.log("Novo número secreto:", numsec);

    document.getElementById("palpite").value = "";
    document.getElementById("resposta").innerText = "";
    document.getElementById("palpite").disabled = false;
    document.getElementById("botao").disabled = false;
    document.getElementById("palpite").focus();
    }