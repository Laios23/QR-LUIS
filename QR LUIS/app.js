function generarQR(){
    let nombre = document.getElementById('nombre').value;
    let telefono = document.getElementById('telefono').value;
    let email = document.getElementById('email').value;
    let empresa = document.getElementById('empresa').value;

    let vcard = `BEGIN:VCARD
VERSION:3.0
FN:${nombre}
ORG:${empresa}
TEL:${telefono}
EMAIL:${email}
END:VCARD`;

    let qrContainer = document.getElementById("qr");
    qrContainer.innerHTML = "";

    new QRCode(qrContainer, {
        text: vcard,
        width: 200,
        height: 200
    });
}
