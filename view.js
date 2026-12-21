/* VISTA: dibuja la pantalla a partir del modelo. No guarda datos ni decide nada. */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const q = (s, r = document) => r.querySelector(s);

class Vista {
  constructor(m) { this.m = m; }

  montar() {
    q("#sectores").innerHTML = this.m.tarifarios.map(t => this.seccion(t)).join("") + this.seccionInsumos();
    this.m.tarifarios.forEach(t => this.refrescarPrecio(this.sec(t.id)));
    q("#tal").value = this.m.taller;
  }

  sec(id) { return q('details[data-t="' + id + '"]'); }

  cabecera(id, nombre) {
    return '<summary><span>' + esc(nombre) + '</span><b class="bg" data-bg="' + id + '"></b></summary>';
  }

  seccion(t) {
    const opts = t.grupos.map((g, gi) => '<optgroup label="' + esc(g.nombre) + '">' +
      g.items.map((it, ii) => '<option value="' + gi + "." + ii + '">' + esc(it.mostrar) + "</option>").join("") + "</optgroup>").join("");
    return '<details class="sec" data-t="' + t.id + '">' + this.cabecera(t.id, t.nombre) + '<div class="body">' +
      '<label class="f">Prenda o trabajo<select data-a="item">' + opts + "</select></label>" +
      '<label class="f" data-var hidden>Para<select data-a="var"></select></label>' +
      '<div class="row"><label class="f">Precio<input type="number" inputmode="decimal" min="0" data-a="precio"></label>' +
      '<label class="f">Cantidad<input type="number" inputmode="numeric" min="1" value="1" data-a="qty"></label></div>' +
      '<label class="chk"><input type="checkbox" data-a="guardar"><span>Guardar este precio como mío para la próxima</span></label>' +
      '<button class="btn" type="button" data-a="add">Agregar</button>' +
      '<div data-l="' + t.id + '"></div>' + (t.nota ? '<p class="note">' + esc(t.nota) + "</p>" : "") + "</div></details>";
  }

  seccionInsumos() {
    return '<details class="sec" data-t="insumos">' + this.cabecera("insumos", "Insumos y extras") + '<div class="body">' +
      '<label class="f">Qué es<input type="text" data-a="nombre" placeholder="Ej: cierre de 60 cm" autocomplete="off"></label>' +
      '<div class="row"><label class="f">Precio<input type="number" inputmode="decimal" min="0" data-a="precio"></label>' +
      '<label class="f">Cantidad<input type="number" inputmode="numeric" min="1" value="1" data-a="qty"></label></div>' +
      '<button class="btn" type="button" data-a="add">Agregar</button><div data-l="insumos"></div>' +
      '<p class="note">Elástico, botones, cierres y demás. Se suman al total, sin el 10 % de hilos ni nada más.</p></div></details>';
  }

  /* Lee qué prenda, variante y precio base hay elegidos en una sección. */
  seleccion(det) {
    const t = this.m.tarifario(det.dataset.t);
    const [gi, ii] = q("[data-a=item]", det).value.split(".").map(Number);
    const it = t.grupos[gi].items[ii], vs = this.m.variantesDe(it);
    const v = vs.length ? Number(q("[data-a=var]", det).value) : 0;
    return { t, it, vs, v };
  }

  refrescarPrecio(det) {
    if (!det || det.dataset.t === "insumos") return;
    const { t, it, vs } = this.seleccion(det);
    const vsel = q("[data-a=var]", det), prev = vsel.value;
    if (vs.length) {
      vsel.innerHTML = vs.map(i => '<option value="' + i + '">' + esc(t.variantes[i]) + "</option>").join("");
      if (vs.includes(Number(prev))) vsel.value = prev;
    }
    q("[data-var]", det).hidden = !vs.length;
    const s = this.seleccion(det);
    q("[data-a=precio]", det).value = this.m.precio(s.t, s.it, s.v);
    q("[data-a=guardar]", det).checked = false;
  }

  refrescarTodosLosPrecios() { this.m.tarifarios.forEach(t => this.refrescarPrecio(this.sec(t.id))); }

  render() {
    this.m.sectores().forEach(s => {
      const ls = this.m.delSector(s.id);
      q('[data-l="' + s.id + '"]').innerHTML = ls.map(l =>
        '<div class="ln" data-id="' + l.id + '"><div class="nm">' + esc(l.nombre) + '</div><div class="rw">' +
        '<div class="st"><button type="button" data-a="m" aria-label="Menos">−</button><span>' + l.qty + '</span><button type="button" data-a="p" aria-label="Más">+</button></div>' +
        '<label class="pr">$<input type="number" inputmode="decimal" min="0" value="' + l.precio + '" data-a="pr" aria-label="Precio"></label>' +
        '<b class="sb"></b><button type="button" class="x" data-a="x" aria-label="Quitar">×</button></div></div>').join("") +
        (ls.length ? '<div class="tr sub"><span>Subtotal ' + esc(s.nombre.toLowerCase()) + '</span><b data-sub="' + s.id + '"></b></div>' : "");
    });
    this.totales();
  }

  campos() {
    return {
      cliente: q("#cli").value.trim(), taller: q("#tal").value.trim(), tel: q("#tel").value,
      hilos: q("#hilos").checked, pago: q("#pago").value, desc: parseFloat(q("#desc").value) || 0
    };
  }

  /* Actualiza montos sin volver a dibujar (así no se pierde el foco al escribir). */
  totales() {
    const c = this.campos(), m = this.m, t = m.totales(c.hilos, c.desc);
    document.querySelectorAll(".ln").forEach(el => {
      const l = m.linea(el.dataset.id); if (l) q(".sb", el).textContent = fm(l.precio * l.qty);
    });
    m.sectores().forEach(s => {
      const n = m.delSector(s.id).length, sub = m.subtotal(s.id);
      q('[data-bg="' + s.id + '"]').textContent = n ? fm(sub) : "";
      const e = q('[data-sub="' + s.id + '"]'); if (e) e.textContent = fm(sub);
    });
    const secs = m.sectores().filter(s => m.delSector(s.id).length);
    let h = secs.map(s => '<div class="tr"><span>Subtotal ' + esc(s.nombre.toLowerCase()) + "</span><span>" + fm(m.subtotal(s.id)) + "</span></div>").join("");
    if (!secs.length) h = '<p class="empty">Todavía no agregaste nada.</p>';
    if (t.hilos) h += '<div class="tr"><span>Hilos (+10%)</span><span>' + fm(t.hilos) + "</span></div>";
    if (t.descMonto) h += '<div class="tr neg"><span>' + (c.pago === "A convenir" ? "Descuento" : "Descuento por " + c.pago.toLowerCase()) + " (" + t.desc + "%)</span><span>−" + fm(t.descMonto) + "</span></div>";
    q("#resumen").innerHTML = h;
    q("#rtot").textContent = fm(t.total);
    const msg = m.mensaje(c);
    q("#msg").textContent = msg;
    let tel = c.tel.replace(/\D/g, "").replace(/^0+/, "");
    if (tel.length > 10 && !tel.startsWith("54")) {
      for (const i of [2, 3, 4]) if (tel.slice(i, i + 2) === "15" && tel.length === 12) { tel = tel.slice(0, i) + tel.slice(i + 2); break; }
    }
    if (tel && !tel.startsWith("54")) tel = "549" + tel;
    q("#wa").href = "https://wa.me/" + tel + "?text=" + encodeURIComponent(msg);
    const n = m.cantidadPropios();
    q("#nprop").textContent = n ? "Tenés " + n + (n === 1 ? " precio propio guardado." : " precios propios guardados.") : "Estás usando los precios del tarifario.";
  }

  aviso(t) { q("#ok").textContent = t; }
}
