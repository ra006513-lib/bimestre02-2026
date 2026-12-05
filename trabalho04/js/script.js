document.addEventListener("DOMContentLoaded", function () {
    const accordion = document.getElementById("accordionSisifo");
    const status = document.getElementById("statusLeitura");

    accordion.addEventListener("shown.bs.collapse", function (evento) {
        const numero = evento.target.id.replace("pergunta", "");
        status.textContent = "Você está lendo: pergunta " + numero;
    });

    accordion.addEventListener("hidden.bs.collapse", function () {
        if (!accordion.querySelector(".accordion-collapse.show")) {
            status.textContent = "Nenhuma pergunta aberta.";
        }
    });

    const barra = document.getElementById("barraPedra");
    const btnEmpurrar = document.getElementById("btnEmpurrar");
    const mensagem = document.getElementById("mensagemPedra");

    let altura = 0;
    let dias = 0;

    btnEmpurrar.addEventListener("click", function () {
        altura += 20;
        barra.style.width = altura + "%";

        if (altura >= 100) {
            dias++;
            btnEmpurrar.disabled = true;
            mensagem.textContent = "Chegou ao topo! E a pedra rola de volta...";

            setTimeout(function () {
                barra.classList.add("pedra-rolando");
                altura = 0;
                barra.style.width = "0%";

                setTimeout(function () {
                    barra.classList.remove("pedra-rolando");
                    btnEmpurrar.disabled = false;
                    mensagem.textContent =
                        "Dias empurrando: " + dias + ". É preciso imaginar Sísifo feliz.";
                }, 1200);
            }, 800);
        }
    });
});
