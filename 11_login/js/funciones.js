function mostrarDatos(){
    var usuario = document.getElementById("usuario").value;
    var clave = document.getElementById("clave").value;

    datos = 'USUARIO' + '<br>' +  usuario  + '<br>'+ 'CONTRASEÑA' + '<br>' + clave;

    document.getElementById("mensaje").innerHTML = datos;

 

}

document.addEventListener('DOMContentLoaded', () => {
    const TASA_IVA = 0.16;
    const conceptosContainer = document.getElementById('conceptosContainer');
    const agregarConceptoBtn = document.getElementById('agregarConceptoBtn');
    let conceptoIndex = 2;

    function calcularConceptoYTotales(row) {
        const cantidad = parseFloat(row.querySelector('.concept-cantidad').value) || 0;
        const valor = parseFloat(row.querySelector('.concept-valor').value) || 0;
        const importe = cantidad * valor;
        row.querySelector('.concept-importe').value = importe.toFixed(2);
        calcularTotalesFactura();
    }

    function calcularTotalesFactura() {
        let subtotal = 0;
        document.querySelectorAll('.concept-importe').forEach(input => {
            subtotal += parseFloat(input.value) || 0;
        });
        const iva = subtotal * TASA_IVA;
        const total = subtotal + iva;

        document.getElementById('subtotalDisplay').value = subtotal.toFixed(2);
        document.getElementById('ivaDisplay').value = iva.toFixed(2);
        document.getElementById('totalDisplay').value = total.toFixed(2);
    }

    function agregarConcepto() {
        const newRow = document.createElement('div');
        newRow.className = 'row g-2 mb-3 align-items-center concepto-row';
        newRow.dataset.index = conceptoIndex;
        newRow.innerHTML = `
            <div class="col-1 text-danger fs-5 d-flex justify-content-center">
                <span class="remove-concept" style="cursor: pointer;">&times;</span>
            </div>
            <div class="col-2"><label class="form-label">Cantidad:</label><input type="number" class="form-control concept-cantidad" value="1"></div>
            <div class="col-4"><label class="form-label">Descripción:</label><input type="text" class="form-control" value="Nuevo Concepto"></div>
            <div class="col-2"><label class="form-label">Valor Unitario:</label><input type="number" class="form-control concept-valor" value="0.00"></div>
            <div class="col-3"><label class="form-label">Importe:</label><input type="text" class="form-control concept-importe" value="0.00" readonly></div>
        `;
        conceptosContainer.appendChild(newRow);
        conceptoIndex++;
        asignarListenersConcepto(newRow);
        calcularConceptoYTotales(newRow);
    }

    function asignarListenersConcepto(row) {
        const cantidadInput = row.querySelector('.concept-cantidad');
        const valorInput = row.querySelector('.concept-valor');
        const removeButton = row.querySelector('.remove-concept');

        cantidadInput.addEventListener('input', () => calcularConceptoYTotales(row));
        valorInput.addEventListener('input', () => calcularConceptoYTotales(row));

        removeButton.addEventListener('click', () => {
            if (confirm('¿Eliminar este concepto?')) {
                row.remove();
                calcularTotalesFactura();
            }
        });
    }

    document.querySelectorAll('.concepto-row').forEach(asignarListenersConcepto);
    agregarConceptoBtn.addEventListener('click', agregarConcepto);
    calcularTotalesFactura();
});