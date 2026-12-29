/* MODELO: datos de los tarifarios, líneas del presupuesto, precios propios, cálculos y utilidades de dominio. */
function Modelo()
{
    this.tarifarios = [];
    this.lineas = [];
    this.sig = 1;
    this.propios = this.leer("precios-propios") || {};
    this.taller = this.leer("taller") || "";
    this.alias = this.leer("alias") || "";

    var i;
    for (i = 0; i < TARIFARIOS.length; i++)
    {
        this.tarifarios.push(this.parsear(TARIFARIOS[i]));
    }
}

Modelo.prototype.leer = function(k)
{
    try
    {
        return JSON.parse(localStorage.getItem(k));
    }
    catch (e)
    {
        return null;
    }
};

Modelo.prototype.guardar = function(k, v)
{
    try
    {
        localStorage.setItem(k, JSON.stringify(v));
    }
    catch (e)
    {
        /* ignorar si localStorage no esta disponible */
    }
};

Modelo.prototype.parsear = function(t)
{
    let grupos = [];
    let vistos = new Set();
    let g = null;
    let lineas = t.txt.split("\n");
    let i;
    let j;
    let l;
    let p;
    let precios;
    let rawPrecios;
    let it;
    let mostrar;

    for (i = 0; i < lineas.length; i++)
    {
        l = lineas[i].trim();
        if (!l)
        {
            continue;
        }
        if (l.charAt(0) === "#")
        {
            g = { nombre: l.slice(1).trim(), items: [] };
            grupos.push(g);
            continue;
        }
        p = l.split("|");
        rawPrecios = p.slice(1);
        precios = [];
        for (j = 0; j < rawPrecios.length; j++)
        {
            if (rawPrecios[j] === "")
            {
                precios.push(null);
            }
            else
            {
                precios.push(Number(rawPrecios[j]));
            }
        }
        if (vistos.has(p[0]))
        {
            mostrar = p[0] + " (" + g.nombre.toLowerCase() + ")";
        }
        else
        {
            mostrar = p[0];
        }
        it = {
            nombre: p[0],
            grupo: g.nombre,
            precios: precios,
            mostrar: mostrar
        };
        vistos.add(p[0]);
        g.items.push(it);
    }

    return {
        id: t.id,
        nombre: t.nombre,
        variantes: t.variantes,
        nota: t.nota,
        grupos: grupos
    };
};

Modelo.prototype.sectores = function()
{
    let resultado = this.tarifarios.slice();
    resultado.push({ id: "insumos", nombre: "Insumos y extras" });
    return resultado;
};

Modelo.prototype.tarifario = function(id)
{
    let i;
    for (i = 0; i < this.tarifarios.length; i++)
    {
        if (this.tarifarios[i].id === id)
        {
            return this.tarifarios[i];
        }
    }
    return null;
};

Modelo.prototype.itemPorIndice = function(tarifarioId, gi, ii)
{
    let t = this.tarifario(tarifarioId);
    if (!t || !t.grupos[gi] || !t.grupos[gi].items[ii])
    {
        return null;
    }
    return { t: t, it: t.grupos[gi].items[ii] };
};

Modelo.prototype.variantesDe = function(it)
{
    let resultado = [];
    let i;
    if (it.precios.length <= 1)
    {
        return resultado;
    }
    for (i = 0; i < it.precios.length; i++)
    {
        if (it.precios[i])
        {
            resultado.push(i);
        }
    }
    return resultado;
};

Modelo.prototype.base = function(it, v)
{
    if (it.precios.length > 1)
    {
        return it.precios[v];
    }
    return it.precios[0];
};

Modelo.prototype.clave = function(t, it, v)
{
    let indice = 0;
    if (it.precios.length > 1)
    {
        indice = v;
    }
    return t.id + "|" + it.grupo + "|" + it.nombre + "|" + indice;
};

Modelo.prototype.precio = function(t, it, v)
{
    let k = this.clave(t, it, v);
    if (k in this.propios)
    {
        return this.propios[k];
    }
    return this.base(it, v);
};

Modelo.prototype.recordar = function(t, it, v, p)
{
    let k = this.clave(t, it, v);
    if (p === this.base(it, v))
    {
        delete this.propios[k];
    }
    else
    {
        this.propios[k] = p;
    }
    this.guardar("precios-propios", this.propios);
};

Modelo.prototype.olvidarPropios = function()
{
    this.propios = {};
    this.guardar("precios-propios", this.propios);
};

Modelo.prototype.cantidadPropios = function()
{
    return Object.keys(this.propios).length;
};

Modelo.prototype.guardarTaller = function(s)
{
    this.taller = s;
    this.guardar("taller", s);
};

Modelo.prototype.guardarAlias = function(s)
{
    this.alias = s;
    this.guardar("alias", s);
};

Modelo.prototype.agregar = function(s, nombre, precio, qty)
{
    let i;
    for (i = 0; i < this.lineas.length; i++)
    {
        if (this.lineas[i].s === s && this.lineas[i].nombre === nombre && this.lineas[i].precio === precio)
        {
            this.lineas[i].qty += qty;
            return;
        }
    }
    this.lineas.push({
        id: this.sig,
        s: s,
        nombre: nombre,
        precio: precio,
        qty: qty
    });
    this.sig += 1;
};

Modelo.prototype.linea = function(id)
{
    let i;
    for (i = 0; i < this.lineas.length; i++)
    {
        if (this.lineas[i].id == id)
        {
            return this.lineas[i];
        }
    }
    return null;
};

Modelo.prototype.cambiarCantidad = function(id, delta)
{
    let l = this.linea(id);
    if (!l)
    {
        return;
    }
    l.qty = Math.max(1, l.qty + delta);
};

Modelo.prototype.cambiarPrecio = function(id, nuevoPrecio)
{
    let l = this.linea(id);
    if (!l)
    {
        return;
    }
    l.precio = Math.max(0, nuevoPrecio);
};

Modelo.prototype.quitar = function(id)
{
    let nuevas = [];
    let i;
    for (i = 0; i < this.lineas.length; i++)
    {
        if (this.lineas[i].id != id)
        {
            nuevas.push(this.lineas[i]);
        }
    }
    this.lineas = nuevas;
};

Modelo.prototype.delSector = function(s)
{
    let resultado = [];
    let i;
    for (i = 0; i < this.lineas.length; i++)
    {
        if (this.lineas[i].s === s)
        {
            resultado.push(this.lineas[i]);
        }
    }
    return resultado;
};

Modelo.prototype.subtotal = function(s)
{
    let lista = this.delSector(s);
    let suma = 0;
    let i;
    for (i = 0; i < lista.length; i++)
    {
        suma += lista[i].precio * lista[i].qty;
    }
    return suma;
};

Modelo.prototype.limpiar = function()
{
    this.lineas = [];
};

Modelo.prototype.totales = function(hilos, desc)
{
    let insumos = this.subtotal("insumos");
    let sumaTotal = 0;
    let i;
    for (i = 0; i < this.lineas.length; i++)
    {
        sumaTotal += this.lineas[i].precio * this.lineas[i].qty;
    }
    let trabajo = sumaTotal - insumos;
    let h = 0;
    if (hilos)
    {
        h = trabajo * 0.1;
    }
    let d = Math.min(100, Math.max(0, desc || 0));
    let bruto = trabajo + h + insumos;
    let dm = bruto * d / 100;
    return {
        trabajo: trabajo,
        insumos: insumos,
        hilos: h,
        desc: d,
        descMonto: dm,
        total: bruto - dm
    };
};

Modelo.prototype.normalizarTelefonoAR = function(telefonoCrudo)
{
    let tel = String(telefonoCrudo || "").replace(/\D/g, "").replace(/^0+/, "");
    let prefijos = [2, 3, 4];
    let i;
    let idx;

    if (tel.length > 10 && tel.indexOf("54") !== 0)
    {
        for (i = 0; i < prefijos.length; i++)
        {
            idx = prefijos[i];
            if (tel.slice(idx, idx + 2) === "15" && tel.length === 12)
            {
                tel = tel.slice(0, idx) + tel.slice(idx + 2);
                break;
            }
        }
    }
    if (tel && tel.indexOf("54") !== 0)
    {
        tel = "549" + tel;
    }
    return tel;
};

Modelo.prototype.obtenerDatosResumen = function(campos)
{
    let todos = this.sectores();
    let sectoresActivos = [];
    let i;
    let s;
    let lineasSector;

    for (i = 0; i < todos.length; i++)
    {
        s = todos[i];
        lineasSector = this.delSector(s.id);
        if (lineasSector.length > 0)
        {
            sectoresActivos.push({
                id: s.id,
                nombre: s.nombre,
                lineas: lineasSector,
                subtotal: this.subtotal(s.id)
            });
        }
    }

    return {
        fecha: new Date().toLocaleDateString("es-AR"),
        taller: campos.taller,
        alias: campos.alias,
        cliente: campos.cliente,
        pago: campos.pago,
        telefonoNormalizado: this.normalizarTelefonoAR(campos.tel),
        sectoresActivos: sectoresActivos,
        todosLosSectores: todos,
        totales: this.totales(campos.hilos, campos.desc),
        cantidadPropios: this.cantidadPropios()
    };
};
