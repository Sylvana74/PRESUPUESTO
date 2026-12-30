/* VISTA: construye y actualiza el DOM a partir de datos planos. No guarda estado ni muta el modelo. */
function formatearMoneda(n)
{
    return "$" + Math.round(n).toLocaleString("es-AR");
}

function crearEl(tag, clase, texto)
{
    let el = document.createElement(tag);
    if (clase)
    {
        el.className = clase;
    }
    if (texto !== undefined && texto !== null)
    {
        el.textContent = texto;
    }
    return el;
}

function vaciarEl(el)
{
    while (el.firstChild)
    {
        el.removeChild(el.firstChild);
    }
}

function Vista()
{
    this.elSectores = document.querySelector("#sectores");
    this.elCli = document.querySelector("#cli");
    this.elTel = document.querySelector("#tel");
    this.elTal = document.querySelector("#tal");
    this.elAli = document.querySelector("#ali");
    this.elHilos = document.querySelector("#hilos");
    this.elPago = document.querySelector("#pago");
    this.elDesc = document.querySelector("#desc");
    this.elResumen = document.querySelector("#resumen");
    this.elRtot = document.querySelector("#rtot");
    this.elMsg = document.querySelector("#msg");
    this.elWa = document.querySelector("#wa");
    this.elCp = document.querySelector("#cp");
    this.elNuevo = document.querySelector("#nuevo");
    this.elReset = document.querySelector("#reset");
    this.elNprop = document.querySelector("#nprop");
    this.elOk = document.querySelector("#ok");
}

Vista.prototype.montar = function(tarifarios, taller, alias)
{
    let i;
    vaciarEl(this.elSectores);
    for (i = 0; i < tarifarios.length; i++)
    {
        this.elSectores.appendChild(this.crearSeccionTarifario(tarifarios[i]));
    }
    this.elSectores.appendChild(this.crearSeccionInsumos());
    this.elTal.value = taller || "";
    this.elAli.value = alias || "";
};

Vista.prototype.crearCabecera = function(id, nombre)
{
    let sum = crearEl("summary");
    let sp = crearEl("span", "", nombre);
    let bg = crearEl("b", "bg");
    bg.dataset.bg = id;
    sum.appendChild(sp);
    sum.appendChild(bg);
    return sum;
};

Vista.prototype.crearSeccionTarifario = function(t)
{
    let det = crearEl("details", "sec");
    det.dataset.t = t.id;
    det.appendChild(this.crearCabecera(t.id, t.nombre));

    let body = crearEl("div", "body");

    let lblItem = crearEl("label", "f", "Prenda o trabajo");
    let selItem = crearEl("select");
    selItem.dataset.a = "item";

    let gi;
    let ii;
    let g;
    let og;
    let opt;
    for (gi = 0; gi < t.grupos.length; gi++)
    {
        g = t.grupos[gi];
        og = crearEl("optgroup");
        og.label = g.nombre;
        for (ii = 0; ii < g.items.length; ii++)
        {
            opt = crearEl("option", "", g.items[ii].mostrar);
            opt.value = gi + "." + ii;
            og.appendChild(opt);
        }
        selItem.appendChild(og);
    }
    lblItem.appendChild(selItem);
    body.appendChild(lblItem);

    let lblVar = crearEl("label", "f", "Para");
    lblVar.dataset.var = "";
    lblVar.hidden = true;
    let selVar = crearEl("select");
    selVar.dataset.a = "var";
    lblVar.appendChild(selVar);
    body.appendChild(lblVar);

    let row = crearEl("div", "row");
    let lblPrecio = crearEl("label", "f", "Precio");
    let inpPrecio = crearEl("input");
    inpPrecio.type = "number";
    inpPrecio.inputMode = "decimal";
    inpPrecio.min = "0";
    inpPrecio.dataset.a = "precio";
    lblPrecio.appendChild(inpPrecio);

    let lblQty = crearEl("label", "f", "Cantidad");
    let inpQty = crearEl("input");
    inpQty.type = "number";
    inpQty.inputMode = "numeric";
    inpQty.min = "1";
    inpQty.value = "1";
    inpQty.dataset.a = "qty";
    lblQty.appendChild(inpQty);

    row.appendChild(lblPrecio);
    row.appendChild(lblQty);
    body.appendChild(row);

    let lblChk = crearEl("label", "chk");
    let chk = crearEl("input");
    chk.type = "checkbox";
    chk.dataset.a = "guardar";
    let spChk = crearEl("span", "", "Guardar este precio como mío para la próxima");
    lblChk.appendChild(chk);
    lblChk.appendChild(spChk);
    body.appendChild(lblChk);

    let btn = crearEl("button", "btn", "Agregar");
    btn.type = "button";
    btn.dataset.a = "add";
    body.appendChild(btn);

    let contLineas = crearEl("div");
    contLineas.dataset.l = t.id;
    body.appendChild(contLineas);

    if (t.nota)
    {
        body.appendChild(crearEl("p", "note", t.nota));
    }

    det.appendChild(body);
    return det;
};

Vista.prototype.crearSeccionInsumos = function()
{
    let det = crearEl("details", "sec");
    det.dataset.t = "insumos";
    det.appendChild(this.crearCabecera("insumos", "Insumos y extras"));

    let body = crearEl("div", "body");

    let lblNom = crearEl("label", "f", "Qué es");
    let inpNom = crearEl("input");
    inpNom.type = "text";
    inpNom.dataset.a = "nombre";
    inpNom.placeholder = "Ej: cierre de 60 cm";
    inpNom.autocomplete = "off";
    lblNom.appendChild(inpNom);
    body.appendChild(lblNom);

    let row = crearEl("div", "row");
    let lblPrecio = crearEl("label", "f", "Precio");
    let inpPrecio = crearEl("input");
    inpPrecio.type = "number";
    inpPrecio.inputMode = "decimal";
    inpPrecio.min = "0";
    inpPrecio.dataset.a = "precio";
    lblPrecio.appendChild(inpPrecio);

    let lblQty = crearEl("label", "f", "Cantidad");
    let inpQty = crearEl("input");
    inpQty.type = "number";
    inpQty.inputMode = "numeric";
    inpQty.min = "1";
    inpQty.value = "1";
    inpQty.dataset.a = "qty";
    lblQty.appendChild(inpQty);

    row.appendChild(lblPrecio);
    row.appendChild(lblQty);
    body.appendChild(row);

    let btn = crearEl("button", "btn", "Agregar");
    btn.type = "button";
    btn.dataset.a = "add";
    body.appendChild(btn);

    let contLineas = crearEl("div");
    contLineas.dataset.l = "insumos";
    body.appendChild(contLineas);

    body.appendChild(crearEl("p", "note", "Elástico, botones, cierres y demás. Se suman al total, sin el 10 % de hilos ni nada más."));

    det.appendChild(body);
    return det;
};

Vista.prototype.seccionEl = function(id)
{
    return this.elSectores.querySelector('details[data-t="' + id + '"]');
};

Vista.prototype.leerSeleccion = function(id)
{
    let det = this.seccionEl(id);
    if (!det)
    {
        return null;
    }
    let qty = Math.max(1, parseInt(det.querySelector("[data-a=qty]").value, 10) || 1);
    let precio = Math.max(0, parseFloat(det.querySelector("[data-a=precio]").value) || 0);

    if (id === "insumos")
    {
        let campoNombre = det.querySelector("[data-a=nombre]");
        return {
            id: id,
            nombre: campoNombre.value.trim(),
            precio: precio,
            qty: qty
        };
    }

    let partes = det.querySelector("[data-a=item]").value.split(".");
    let gi = Number(partes[0]);
    let ii = Number(partes[1]);
    let selVar = det.querySelector("[data-a=var]");
    let v = Number(selVar.value) || 0;
    let guardar = det.querySelector("[data-a=guardar]").checked;

    return {
        id: id,
        gi: gi,
        ii: ii,
        v: v,
        precio: precio,
        qty: qty,
        guardar: guardar
    };
};

Vista.prototype.enfocarNombreInsumo = function()
{
    let det = this.seccionEl("insumos");
    if (det)
    {
        det.querySelector("[data-a=nombre]").focus();
    }
};

Vista.prototype.resetearFormularioSeccion = function(id)
{
    let det = this.seccionEl(id);
    if (!det)
    {
        return;
    }
    det.querySelector("[data-a=qty]").value = "1";
    if (id === "insumos")
    {
        det.querySelector("[data-a=nombre]").value = "";
        det.querySelector("[data-a=precio]").value = "";
    }
    else
    {
        det.querySelector("[data-a=guardar]").checked = false;
    }
};

Vista.prototype.actualizarPrecioSeccion = function(id, opcionesVariantes, precioActual)
{
    let det = this.seccionEl(id);
    if (!det || id === "insumos")
    {
        return;
    }
    let lblVar = det.querySelector("[data-var]");
    let selVar = det.querySelector("[data-a=var]");
    let prev = selVar.value;
    let i;
    let opt;
    let existePrev = false;

    vaciarEl(selVar);
    if (opcionesVariantes.length > 0)
    {
        for (i = 0; i < opcionesVariantes.length; i++)
        {
            opt = crearEl("option", "", opcionesVariantes[i].etiqueta);
            opt.value = String(opcionesVariantes[i].indice);
            selVar.appendChild(opt);
            if (String(opcionesVariantes[i].indice) === prev)
            {
                existePrev = true;
            }
        }
        if (existePrev)
        {
            selVar.value = prev;
        }
        lblVar.hidden = false;
    }
    else
    {
        lblVar.hidden = true;
    }

    det.querySelector("[data-a=precio]").value = precioActual;
    det.querySelector("[data-a=guardar]").checked = false;
};

Vista.prototype.renderLineas = function(sectoresConLineas)
{
    let i;
    let j;
    let s;
    let cont;
    let l;
    let ln;
    let rw;
    let st;
    let btnM;
    let spQty;
    let btnP;
    let lblPr;
    let inpPr;
    let sb;
    let btnX;
    let trSub;

    for (i = 0; i < sectoresConLineas.length; i++)
    {
        s = sectoresConLineas[i];
        cont = this.elSectores.querySelector('[data-l="' + s.id + '"]');
        vaciarEl(cont);

        for (j = 0; j < s.lineas.length; j++)
        {
            l = s.lineas[j];
            ln = crearEl("div", "ln");
            ln.dataset.id = String(l.id);

            ln.appendChild(crearEl("div", "nm", l.nombre));

            rw = crearEl("div", "rw");

            st = crearEl("div", "st");
            btnM = crearEl("button", "", "−");
            btnM.type = "button";
            btnM.dataset.a = "m";
            btnM.setAttribute("aria-label", "Menos");

            spQty = crearEl("span", "", String(l.qty));

            btnP = crearEl("button", "", "+");
            btnP.type = "button";
            btnP.dataset.a = "p";
            btnP.setAttribute("aria-label", "Más");

            st.appendChild(btnM);
            st.appendChild(spQty);
            st.appendChild(btnP);

            lblPr = crearEl("label", "pr", "$");
            inpPr = crearEl("input");
            inpPr.type = "number";
            inpPr.inputMode = "decimal";
            inpPr.min = "0";
            inpPr.value = String(l.precio);
            inpPr.dataset.a = "pr";
            inpPr.setAttribute("aria-label", "Precio");
            lblPr.appendChild(inpPr);

            sb = crearEl("b", "sb");

            btnX = crearEl("button", "x", "×");
            btnX.type = "button";
            btnX.dataset.a = "x";
            btnX.setAttribute("aria-label", "Quitar");

            rw.appendChild(st);
            rw.appendChild(lblPr);
            rw.appendChild(sb);
            rw.appendChild(btnX);

            ln.appendChild(rw);
            cont.appendChild(ln);
        }

        if (s.lineas.length > 0)
        {
            trSub = crearEl("div", "tr sub");
            trSub.appendChild(crearEl("span", "", "Subtotal " + s.nombre.toLowerCase()));
            let bSub = crearEl("b");
            bSub.dataset.sub = s.id;
            trSub.appendChild(bSub);
            cont.appendChild(trSub);
        }
    }
};

Vista.prototype.leerCampos = function()
{
    return {
        cliente: this.elCli.value.trim(),
        taller: this.elTal.value.trim(),
        alias: this.elAli.value.trim(),
        tel: this.elTel.value,
        hilos: this.elHilos.checked,
        pago: this.elPago.value,
        desc: parseFloat(this.elDesc.value) || 0
    };
};

Vista.prototype.limpiarCamposCliente = function()
{
    this.elCli.value = "";
    this.elTel.value = "";
    this.elDesc.value = "";
    this.elHilos.checked = false;
};

Vista.prototype.formatearMensaje = function(resumen)
{
    let ln = "──────────────\n";
    let m = "🧵 *PRESUPUESTO*\n";
    let i;
    let j;
    let s;
    let l;
    let lineaItem;
    let etiquetaDesc;

    if (resumen.taller)
    {
        m += resumen.taller + "\n";
    }
    m += ln + "📅 Fecha: " + resumen.fecha + "\n";
    if (resumen.cliente)
    {
        m += "👤 Cliente: " + resumen.cliente + "\n";
    }
    if (resumen.sectoresActivos.length === 0)
    {
        return m + "\n(sin trabajos todavía)";
    }

    for (i = 0; i < resumen.sectoresActivos.length; i++)
    {
        s = resumen.sectoresActivos[i];
        m += "\n*" + s.nombre + "*\n";
        for (j = 0; j < s.lineas.length; j++)
        {
            l = s.lineas[j];
            lineaItem = "▪️ " + l.nombre + "\n    ";
            if (l.qty > 1)
            {
                lineaItem += l.qty + " × " + formatearMoneda(l.precio) + " = ";
            }
            lineaItem += "*" + formatearMoneda(l.precio * l.qty) + "*\n";
            m += lineaItem;
        }
        m += "Subtotal " + s.nombre.toLowerCase() + ": " + formatearMoneda(s.subtotal) + "\n";
    }

    m += ln + "*Resumen*\n";
    for (i = 0; i < resumen.sectoresActivos.length; i++)
    {
        s = resumen.sectoresActivos[i];
        m += s.nombre + ": " + formatearMoneda(s.subtotal) + "\n";
    }
    if (resumen.totales.hilos)
    {
        m += "Hilos (+10%): " + formatearMoneda(resumen.totales.hilos) + "\n";
    }
    if (resumen.totales.descMonto)
    {
        if (resumen.pago === "A convenir")
        {
            etiquetaDesc = "Descuento";
        }
        else
        {
            etiquetaDesc = "Descuento por " + resumen.pago.toLowerCase();
        }
        m += etiquetaDesc + " (" + resumen.totales.desc + "%): −" + formatearMoneda(resumen.totales.descMonto) + "\n";
    }
    m += "💰 *TOTAL: " + formatearMoneda(resumen.totales.total) + "*\n";
    if (resumen.pago !== "A convenir")
    {
        m += "💳 Forma de pago: " + resumen.pago + "\n";
    }
    if (resumen.pago === "Transferencia" && resumen.alias)
    {
        m += "🏦 Alias para transferir: " + resumen.alias + "\n";
    }
    return m + "\n¡Gracias por tu consulta! 🙌";
};

Vista.prototype.renderTotales = function(resumen)
{
    let i;
    let j;
    let s;
    let l;
    let elLn;
    let elBg;
    let elSub;
    let tr;
    let trHilos;
    let trDesc;
    let etiquetaDesc;
    let msg;

    for (i = 0; i < resumen.sectoresActivos.length; i++)
    {
        s = resumen.sectoresActivos[i];
        for (j = 0; j < s.lineas.length; j++)
        {
            l = s.lineas[j];
            elLn = this.elSectores.querySelector('.ln[data-id="' + l.id + '"] .sb');
            if (elLn)
            {
                elLn.textContent = formatearMoneda(l.precio * l.qty);
            }
        }
    }

    for (i = 0; i < resumen.todosLosSectores.length; i++)
    {
        s = resumen.todosLosSectores[i];
        let activo = null;
        for (j = 0; j < resumen.sectoresActivos.length; j++)
        {
            if (resumen.sectoresActivos[j].id === s.id)
            {
                activo = resumen.sectoresActivos[j];
                break;
            }
        }
        elBg = this.elSectores.querySelector('[data-bg="' + s.id + '"]');
        elSub = this.elSectores.querySelector('[data-sub="' + s.id + '"]');
        if (activo)
        {
            if (elBg)
            {
                elBg.textContent = formatearMoneda(activo.subtotal);
            }
            if (elSub)
            {
                elSub.textContent = formatearMoneda(activo.subtotal);
            }
        }
        else
        {
            if (elBg)
            {
                elBg.textContent = "";
            }
        }
    }

    vaciarEl(this.elResumen);
    if (resumen.sectoresActivos.length === 0)
    {
        this.elResumen.appendChild(crearEl("p", "empty", "Todavía no agregaste nada."));
    }
    else
    {
        for (i = 0; i < resumen.sectoresActivos.length; i++)
        {
            s = resumen.sectoresActivos[i];
            tr = crearEl("div", "tr");
            tr.appendChild(crearEl("span", "", "Subtotal " + s.nombre.toLowerCase()));
            tr.appendChild(crearEl("span", "", formatearMoneda(s.subtotal)));
            this.elResumen.appendChild(tr);
        }
    }

    if (resumen.totales.hilos)
    {
        trHilos = crearEl("div", "tr");
        trHilos.appendChild(crearEl("span", "", "Hilos (+10%)"));
        trHilos.appendChild(crearEl("span", "", formatearMoneda(resumen.totales.hilos)));
        this.elResumen.appendChild(trHilos);
    }

    if (resumen.totales.descMonto)
    {
        if (resumen.pago === "A convenir")
        {
            etiquetaDesc = "Descuento";
        }
        else
        {
            etiquetaDesc = "Descuento por " + resumen.pago.toLowerCase();
        }
        trDesc = crearEl("div", "tr neg");
        trDesc.appendChild(crearEl("span", "", etiquetaDesc + " (" + resumen.totales.desc + "%)"));
        trDesc.appendChild(crearEl("span", "", "−" + formatearMoneda(resumen.totales.descMonto)));
        this.elResumen.appendChild(trDesc);
    }

    this.elRtot.textContent = formatearMoneda(resumen.totales.total);

    msg = this.formatearMensaje(resumen);
    this.elMsg.textContent = msg;
    let destino = resumen.telefonoNormalizado ? "phone=" + resumen.telefonoNormalizado + "&" : "";
    this.elWa.href = "https://api.whatsapp.com/send?" + destino + "text=" + encodeURIComponent(msg);

    if (resumen.cantidadPropios > 0)
    {
        if (resumen.cantidadPropios === 1)
        {
            this.elNprop.textContent = "Tenés 1 precio propio guardado.";
        }
        else
        {
            this.elNprop.textContent = "Tenés " + resumen.cantidadPropios + " precios propios guardados.";
        }
    }
    else
    {
        this.elNprop.textContent = "Estás usando los precios del tarifario.";
    }
};

Vista.prototype.obtenerTextoMensaje = function()
{
    return this.elMsg.textContent;
};

Vista.prototype.seleccionarMensajeParaCopia = function()
{
    let r = document.createRange();
    r.selectNodeContents(this.elMsg);
    let s = window.getSelection();
    s.removeAllRanges();
    s.addRange(r);
};

Vista.prototype.aviso = function(texto)
{
    this.elOk.textContent = texto;
};

Vista.prototype.vincularEventos = function(handlers)
{
    this.elSectores.addEventListener("change", function(e)
    {
        let a = e.target.dataset.a;
        let det;
        if (a === "item" || a === "var")
        {
            det = e.target.closest("details");
            if (det)
            {
                handlers.alCambiarSeleccion(det.dataset.t);
            }
        }
    });

    this.elSectores.addEventListener("click", function(e)
    {
        let b = e.target.closest("button");
        if (!b)
        {
            return;
        }
        let a = b.dataset.a;
        let det;
        let ln;
        if (a === "add")
        {
            det = b.closest("details");
            if (det)
            {
                handlers.alAgregar(det.dataset.t);
            }
            return;
        }
        ln = b.closest(".ln");
        if (!ln)
        {
            return;
        }
        if (a === "p")
        {
            handlers.alCambiarCantidad(ln.dataset.id, 1);
        }
        else if (a === "m")
        {
            handlers.alCambiarCantidad(ln.dataset.id, -1);
        }
        else if (a === "x")
        {
            handlers.alQuitarLinea(ln.dataset.id);
        }
    });

    this.elSectores.addEventListener("input", function(e)
    {
        if (e.target.dataset.a !== "pr")
        {
            return;
        }
        let ln = e.target.closest(".ln");
        if (!ln)
        {
            return;
        }
        handlers.alCambiarPrecio(ln.dataset.id, parseFloat(e.target.value) || 0);
    });

    let listaInputs = [this.elCli, this.elTel, this.elDesc, this.elHilos, this.elPago];
    let i;
    for (i = 0; i < listaInputs.length; i++)
    {
        listaInputs[i].addEventListener("input", handlers.alCambiarParametros);
    }

    this.elTal.addEventListener("input", handlers.alCambiarTaller);
    this.elAli.addEventListener("input", handlers.alCambiarAlias);
    this.elCp.addEventListener("click", handlers.alCopiar);
    this.elNuevo.addEventListener("click", handlers.alNuevo);
    this.elReset.addEventListener("click", handlers.alResetearPrecios);
};
