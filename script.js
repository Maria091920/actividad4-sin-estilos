async function cargarDatos() {

    const respuestaJSON = await fetch("datos.json");
    const datos = await respuestaJSON.json();

    const respuestaXML = await fetch("empleados.xml");
    const textoXML = await respuestaXML.text();

    const parser = new DOMParser();

    const xml = parser.parseFromString(textoXML, "application/xml");

    const nombre =
    xml.getElementsByTagName("nombre")[0].textContent;

    const apellidos =
    xml.getElementsByTagName("apellidos")[0].textContent;

    const departamento =
    xml.getElementsByTagName("departamento")[0].textContent;

    const fecha = new Date();

    const fechaActual =
    fecha.toLocaleDateString("es-MX");

    document.getElementById("contenido").innerHTML =

    `
    <h1>${datos.empresa}</h1>

    <p><strong>Fecha:</strong> ${fechaActual}</p>

    <hr>

    <h2>${datos.titulo}</h2>

    <p>${datos.mensaje}</p>

    <br>

    <p>
    <strong>Empleado:</strong>
    ${nombre} ${apellidos}
    </p>

    <p>
    <strong>Departamento:</strong>
    ${departamento}
    </p>

    <br>

    <p>
    <strong>Emisor:</strong>
    ${datos.emisor}
    </p>

    <p>
    <strong>Firma:</strong>
    ${datos.firma}
    </p>
    `;
}

cargarDatos();