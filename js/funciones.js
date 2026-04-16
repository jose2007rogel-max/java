function procesarTodo(event) {
    // Evita que la página se recargue
    event.preventDefault();

    // 1. Obtener datos de texto
    let nombre = document.getElementById("nombre").value;
    let ap = document.getElementById("ap").value;

    // 2. Obtener datos numéricos
    let inicio = parseInt(document.getElementById("inicio").value);
    let fin = parseInt(document.getElementById("fin").value);
    let primos = [];

    // 3. Lógica de números primos
    for (let i = inicio; i <= fin; i++) {
        let divisores = 0;
        for (let j = 1; j <= i; j++) {
            if (i % j === 0) divisores++;
        }
        if (divisores === 2) {
            primos.push(i);
        }
    }

    // 4. Mostrar todo acumulado (uno debajo del otro)
    document.getElementById("mostrar").innerHTML = 
        "<h3>Resultados:</h3>" +
        "Nombre completo: " + nombre + " " + ap + "<br>" +
        "Números primos: " + primos.join(", ") + "<br>" +
        "Cantidad total de primos: " + primos.length;
}
