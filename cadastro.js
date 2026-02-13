
    const loginForm = document.getElementById('loginForm');
    const botaoEntrar = loginForm.querySelector('.botao');

    loginForm.addEventListener('submit', function(event) {
       
        event.preventDefault();

      
        const usuario = document.getElementById('usuario').value;
        const senha = document.getElementById('senha').value;
        const lembrar = document.getElementById('lembrar').checked;

   
        const textoOriginal = botaoEntrar.innerText;
        botaoEntrar.innerText = "Autenticando...";
        botaoEntrar.style.opacity = "0.7";
        botaoEntrar.disabled = true;

      
        setTimeout(() => {
            console.log("Dados enviados:", { usuario, senha, lembrar });

        
            if (usuario === "admin" && senha === "123456") {
                alert("Login realizado com sucesso!...");
               
            } else {
                alert("Usuário ou senha incorretos.");
                
              
                botaoEntrar.innerText = textoOriginal;
                botaoEntrar.style.opacity = "1";
                botaoEntrar.disabled = false;
            }
        }, 1500);
    });
