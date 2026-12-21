/* CONTROLADOR: escucha lo que hace la persona y le pide al modelo y a la vista que se actualicen. */
class Controlador {
  constructor(m, v) {
    this.m = m; this.v = v;
    v.montar(); v.render();
    this.enlazar();
  }

  enlazar() {
    const S = q("#sectores");
    S.addEventListener("change", e => {
      const a = e.target.dataset.a;
      if (a === "item" || a === "var") this.v.refrescarPrecio(e.target.closest("details"));
    });
    S.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      const a = b.dataset.a;
      if (a === "add") return this.agregar(b.closest("details"));
      const ln = b.closest(".ln"); if (!ln) return;
      const l = this.m.linea(ln.dataset.id); if (!l) return;
      if (a === "p") l.qty++;
      else if (a === "m") l.qty = Math.max(1, l.qty - 1);
      else if (a === "x") this.m.quitar(l.id);
      this.v.render();
    });
    S.addEventListener("input", e => {
      if (e.target.dataset.a !== "pr") return;
      const l = this.m.linea(e.target.closest(".ln").dataset.id);
      if (l) { l.precio = Math.max(0, parseFloat(e.target.value) || 0); this.v.totales(); }
    });

    ["#cli", "#tel", "#desc", "#hilos", "#pago"].forEach(s => q(s).addEventListener("input", () => this.v.totales()));
    q("#tal").addEventListener("input", () => { this.m.guardarTaller(q("#tal").value); this.v.totales(); });

    q("#cp").addEventListener("click", () => this.copiar());
    q("#nuevo").addEventListener("click", () => {
      this.m.limpiar();
      ["#cli", "#tel", "#desc"].forEach(s => q(s).value = "");
      q("#hilos").checked = false; this.v.aviso(""); this.v.render();
    });
    q("#reset").addEventListener("click", () => {
      this.m.olvidarPropios(); this.v.refrescarTodosLosPrecios(); this.v.totales();
      this.v.aviso("Listo, volvieron los precios del tarifario.");
    });
  }

  agregar(det) {
    const id = det.dataset.t;
    const cant = Math.max(1, parseInt(q("[data-a=qty]", det).value) || 1);
    const precio = Math.max(0, parseFloat(q("[data-a=precio]", det).value) || 0);
    if (id === "insumos") {
      const campo = q("[data-a=nombre]", det), nombre = campo.value.trim();
      if (!nombre) { campo.focus(); return; }
      this.m.agregar(id, nombre, precio, cant);
      campo.value = ""; q("[data-a=precio]", det).value = "";
    } else {
      const s = this.v.seleccion(det);
      const nombre = s.it.mostrar + (s.vs.length ? " (" + s.t.variantes[s.v] + ")" : "");
      if (q("[data-a=guardar]", det).checked) this.m.recordar(s.t, s.it, s.v, precio);
      this.m.agregar(id, nombre, precio, cant);
      q("[data-a=guardar]", det).checked = false;
    }
    q("[data-a=qty]", det).value = 1;
    this.v.render();
  }

  async copiar() {
    const t = q("#msg").textContent; let ok = false;
    try { await navigator.clipboard.writeText(t); ok = true; } catch (e) {}
    if (!ok) {
      try {
        const r = document.createRange(); r.selectNodeContents(q("#msg"));
        const s = getSelection(); s.removeAllRanges(); s.addRange(r); ok = document.execCommand("copy");
      } catch (e) {}
    }
    this.v.aviso(ok ? "Texto copiado." : "No se pudo copiar. Mantené apretado el texto para seleccionarlo.");
  }
}

window.addEventListener("DOMContentLoaded", () => { const m = new Modelo(); new Controlador(m, new Vista(m)); });
