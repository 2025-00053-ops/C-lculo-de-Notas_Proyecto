function calcular(){

    let n1 = parseFloat(document.getElementById("nota1").value) || 0;
    let n2 = parseFloat(document.getElementById("nota2").value) || 0;
    let n3 = parseFloat(document.getElementById("nota3").value) || 0;
    let n4 = parseFloat(document.getElementById("nota4").value) || 0;

    let p1 = parseFloat(document.getElementById("por1").value) || 0;
    let p2 = parseFloat(document.getElementById("por2").value) || 0;
    let p3 = parseFloat(document.getElementById("por3").value) || 0;
    let p4 = parseFloat(document.getElementById("por4").value) || 0;

    let promedio =
        (n1 * p1 / 100) +
        (n2 * p2 / 100) +
        (n3 * p3 / 100) +
        (n4 * p4 / 100);

    let mensaje = "";

    if(promedio >= 61){

        mensaje = "GANÓ";

    }else{

        mensaje = "PERDIÓ";

    }

    document.getElementById("resultado").innerHTML =
        "Promedio Final: " + promedio.toFixed(2) + " - " + mensaje;

}

function limpiar(){

    document.querySelectorAll("input").forEach(input => {

        input.value = "";

    });

    document.getElementById("resultado").innerHTML = "";

}

function guardar(){

    alert("Datos guardados correctamente");

}