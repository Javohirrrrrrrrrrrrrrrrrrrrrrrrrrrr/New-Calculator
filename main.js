function hisobla() {
    let son1 = parseFloat(document.getElementById("son1").value);
    let son2 = parseFloat(document.getElementById("son2").value);
    let amal = document.getElementById("amal").value;
    let natija;

    switch (amal) {
        case "+":
            natija = son1 + son2;
            break;

        case "-":
            natija = son1 - son2;
            break;

        case "*":
            natija = son1 * son2;
            break;

        case "/":
            natija = son2 !== 0 ? son1 / son2 : "0 ga bo‘lish mumkin emas!";
            break;

        case "daraja":
            natija = son1 ** son2;
            break;

        case "%":
            natija = (son1 * son2) / 100;
            break;

        case "√":
            natija = son1 >= 0 ? Math.sqrt(son1) : "Manfiy sonning ildizi yo‘q!";
            break;

        case "max":
            natija = Math.max(son1, son2);
            break;

        case "min":
            natija = Math.min(son1, son2);
            break;

        default:
            natija = "Noma’lum amal!";
    }

    document.getElementById("natija").innerText = "Natija: " + natija;
}
