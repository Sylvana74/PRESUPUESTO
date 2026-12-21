/* MODELO: datos de los tarifarios, líneas del presupuesto, precios propios y cálculos. No toca la pantalla. */
const fm = n => "$" + Math.round(n).toLocaleString("es-AR");

class Modelo {
  constructor() {
    this.tarifarios = TARIFARIOS.map(t => this.parsear(t));
    this.lineas = [];
    this.sig = 1;
    this.propios = this.leer("precios-propios") || {};
    this.taller = this.leer("taller") || "";
  }

  leer(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  guardar(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  parsear(t) {
    const grupos = [], vistos = new Set();
    let g = null;
    t.txt.split("\n").map(l => l.trim()).filter(Boolean).forEach(l => {
      if (l[0] === "#") { g = { nombre: l.slice(1).trim(), items: [] }; grupos.push(g); return; }
      const p = l.split("|");
      const it = { nombre: p[0], grupo: g.nombre, precios: p.slice(1).map(x => x === "" ? null : Number(x)) };
      it.mostrar = vistos.has(p[0]) ? p[0] + " (" + g.nombre.toLowerCase() + ")" : p[0];
      vistos.add(p[0]);
      g.items.push(it);
    });
    return { ...t, grupos };
  }

  sectores() { return this.tarifarios.concat([{ id: "insumos", nombre: "Insumos y extras" }]); }
  tarifario(id) { return this.tarifarios.find(t => t.id === id); }
  variantesDe(it) { return it.precios.length > 1 ? it.precios.map((p, i) => p ? i : -1).filter(i => i >= 0) : []; }
  base(it, v) { return it.precios.length > 1 ? it.precios[v] : it.precios[0]; }
  clave(t, it, v) { return t.id + "|" + it.grupo + "|" + it.nombre + "|" + (it.precios.length > 1 ? v : 0); }

  precio(t, it, v) {
    const k = this.clave(t, it, v);
    return k in this.propios ? this.propios[k] : this.base(it, v);
  }
  recordar(t, it, v, p) {
    const k = this.clave(t, it, v);
    if (p === this.base(it, v)) delete this.propios[k]; else this.propios[k] = p;
    this.guardar("precios-propios", this.propios);
  }
  olvidarPropios() { this.propios = {}; this.guardar("precios-propios", this.propios); }
  cantidadPropios() { return Object.keys(this.propios).length; }
  guardarTaller(s) { this.taller = s; this.guardar("taller", s); }

  agregar(s, nombre, precio, qty) {
    const e = this.lineas.find(l => l.s === s && l.nombre === nombre && l.precio === precio);
    if (e) e.qty += qty; else this.lineas.push({ id: this.sig++, s, nombre, precio, qty });
  }
  linea(id) { return this.lineas.find(l => l.id == id); }
  quitar(id) { this.lineas = this.lineas.filter(l => l.id != id); }
  delSector(s) { return this.lineas.filter(l => l.s === s); }
  subtotal(s) { return this.delSector(s).reduce((a, l) => a + l.precio * l.qty, 0); }
  limpiar() { this.lineas = []; }

  totales(hilos, desc) {
    const insumos = this.subtotal("insumos");
    const trabajo = this.lineas.reduce((a, l) => a + l.precio * l.qty, 0) - insumos;
    const h = hilos ? trabajo * 0.1 : 0;
    const d = Math.min(100, Math.max(0, desc || 0));
    const bruto = trabajo + h + insumos, dm = bruto * d / 100;
    return { trabajo, insumos, hilos: h, desc: d, descMonto: dm, total: bruto - dm };
  }

  mensaje(d) {
    const t = this.totales(d.hilos, d.desc), ln = "──────────────\n";
    const secs = this.sectores().filter(s => this.delSector(s.id).length);
    let m = "🧵 *PRESUPUESTO*\n";
    if (d.taller) m += d.taller + "\n";
    m += ln + "📅 Fecha: " + new Date().toLocaleDateString("es-AR") + "\n";
    if (d.cliente) m += "👤 Cliente: " + d.cliente + "\n";
    if (!secs.length) return m + "\n(sin trabajos todavía)";
    secs.forEach(s => {
      m += "\n*" + s.nombre + "*\n";
      this.delSector(s.id).forEach(l => {
        m += "▪️ " + l.nombre + "\n    " + (l.qty > 1 ? l.qty + " × " + fm(l.precio) + " = " : "") + "*" + fm(l.precio * l.qty) + "*\n";
      });
      m += "Subtotal " + s.nombre.toLowerCase() + ": " + fm(this.subtotal(s.id)) + "\n";
    });
    m += ln + "*Resumen*\n";
    secs.forEach(s => { m += s.nombre + ": " + fm(this.subtotal(s.id)) + "\n"; });
    if (t.hilos) m += "Hilos (+10%): " + fm(t.hilos) + "\n";
    if (t.descMonto) m += (d.pago === "A convenir" ? "Descuento" : "Descuento por " + d.pago.toLowerCase()) + " (" + t.desc + "%): −" + fm(t.descMonto) + "\n";
    m += "💰 *TOTAL: " + fm(t.total) + "*\n";
    if (d.pago !== "A convenir") m += "💳 Forma de pago: " + d.pago + "\n";
    return m + "\n¡Gracias por tu consulta! 🙌";
  }
}
