// Slider

let contador = 1;


setInterval( function (){
    document.getElementById('slide'+ contador).checked = true;
    contador ++;

    if( contador > 3){
        contador = 1;
    }

}, 3000);


//  formulário 
 document.getElementById("contatoForm").addEventListener("submit", function(event) {
            let nome = document.getElementById("nome").value.trim();
            let email = document.getElementById("email").value.trim();
            let mensagem = document.getElementById("mensagem").value.trim();

            let erro = false;


            document.getElementById("erroNome").innerText = "";
            document.getElementById("erroEmail").innerText = "";
            document.getElementById("erroMensagem").innerText = "";

            if (nome === "") {
                document.getElementById("erroNome").innerText = "O nome é obrigatório.";
                erro = true;
            }

            if (email === "" || !email.includes("@") || !email.includes(".")) {
                document.getElementById("erroEmail").innerText = "Digite um e-mail válido.";
                erro = true;
            }

            if (mensagem === "") {
                document.getElementById("erroMensagem").innerText = "A mensagem é obrigatória.";
                erro = true;
            }


            if (erro) {
                event.preventDefault();
            } else {
                alert("Formulário enviado com sucesso!");
            }
        });