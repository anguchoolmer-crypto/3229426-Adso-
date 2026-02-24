function determinarDia() {

    let numero = parseInt(document.getElementById("numeroDia").value);
    let resultado = "";

    switch (numero) {
        case 1:
            resultado = "Lunes";
            break;
        case 2:
            resultado = "Martes";
            break;
        case 3:
            resultado = "Miércoles";
            break;
        case 4:
            resultado = "Jueves";
            break;
        case 5:
            resultado = "Viernes";
            break;
        case 6:
            resultado = "Sábado";
            break;
        case 7:
            resultado = "Domingo";
            break;
         case 8:
            resultado = "Festivo";
            break;
        default:
            resultado = "Número inválido. Ingresa un número del 1 al 7.";
    }

    document.getElementById("resultado").innerText = resultado;
}