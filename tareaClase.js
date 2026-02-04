"use Strict"
function fnoperaciones() {
    nombre1 = document.getElementById("txtnombre1").value;
    numero1=document.getElementById("num1").value
    numero2=document.getElementById("num2").value

    resultadoSuma = parseInt(numero1) + parseInt(numero2)
    console.log("El resultadode la suma: ", numero1, " + ", numero2, "es:", resultadoSuma)

    resultadoResta = parseInt(numero1) - parseInt(numero2)
    console.log("El resultado de la resta:", numero1, "-", numero2, "es:", resultadoResta)

    resultadoMultiplicación = parseInt(numero1) * parseInt(numero2)
    console.log("El resultado de la Multiplicación:", numero1, "*", numero2, "es:", resultadoMultiplicación)


    fnAlerta(nombre1);
    fnSalidaParrafo(resultadoSuma);

}


function fnAlerta(nombre1){
    alert(`El dato ingresado en caja fue: ${nombre1}`);
}

function  fnSalidaParrafo(resultadoSuma){
    document.getElementById("divSalidaSuma").innerHTML = "El resultado de la suma es:" + resultadoSuma;
    document.getElementById("divSalidaResta").innerHTML = "El resultado de la resta es:" + resultadoResta;
    document.getElementById("divSalidaMultiplicación").innerHTML = "El resultado de la multiplicación es:" + resultadoMultiplicación;

}

    
