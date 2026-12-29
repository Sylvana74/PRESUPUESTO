/* CONTROLADOR: coordina eventos de la vista con operaciones del modelo. No toca el DOM. */
function Controlador(m, v)
{
    this.m = m;
    this.v = v;

    this.v.montar(this.m.tarifarios, this.m.taller, this.m.alias);
    this.refrescarTodosLosPrecios();
    this.renderizarTodo();
    this.enlazar();
}

Controlador.prototype.enlazar = function()
{
    this.v.vincularEventos({
        alCambiarSeleccion: this.alCambiarSeleccion.bind(this),
        alAgregar: this.alAgregar.bind(this),
        alCambiarCantidad: this.alCambiarCantidad.bind(this),
        alCambiarPrecio: this.alCambiarPrecio.bind(this),
        alQuitarLinea: this.alQuitarLinea.bind(this),
        alCambiarParametros: this.actualizarTotales.bind(this),
        alCambiarTaller: this.alCambiarTaller.bind(this),
        alCambiarAlias: this.alCambiarAlias.bind(this),
        alCopiar: this.alCopiar.bind(this),
        alNuevo: this.alNuevo.bind(this),
        alResetearPrecios: this.alResetearPrecios.bind(this)
    });
};

Controlador.prototype.armarOpcionesVariantes = function(t, vs)
{
    let opciones = [];
    let i;
    for (i = 0; i < vs.length; i++)
    {
        opciones.push({
            indice: vs[i],
            etiqueta: t.variantes[vs[i]]
        });
    }
    return opciones;
};

Controlador.prototype.alCambiarSeleccion = function(tarifarioId)
{
    if (tarifarioId === "insumos")
    {
        return;
    }
    let sel = this.v.leerSeleccion(tarifarioId);
    if (!sel)
    {
        return;
    }
    let par = this.m.itemPorIndice(tarifarioId, sel.gi, sel.ii);
    if (!par)
    {
        return;
    }
    let vs = this.m.variantesDe(par.it);
    let opciones = this.armarOpcionesVariantes(par.t, vs);
    let vActual = 0;
    if (vs.length > 0)
    {
        if (vs.indexOf(sel.v) >= 0)
        {
            vActual = sel.v;
        }
        else
        {
            vActual = vs[0];
        }
    }
    let precioActual = this.m.precio(par.t, par.it, vActual);
    this.v.actualizarPrecioSeccion(tarifarioId, opciones, precioActual);
};

Controlador.prototype.refrescarTodosLosPrecios = function()
{
    let i;
    for (i = 0; i < this.m.tarifarios.length; i++)
    {
        this.alCambiarSeleccion(this.m.tarifarios[i].id);
    }
};

Controlador.prototype.alAgregar = function(tarifarioId)
{
    let sel = this.v.leerSeleccion(tarifarioId);
    if (!sel)
    {
        return;
    }

    if (tarifarioId === "insumos")
    {
        if (!sel.nombre)
        {
            this.v.enfocarNombreInsumo();
            return;
        }
        this.m.agregar(tarifarioId, sel.nombre, sel.precio, sel.qty);
        this.v.resetearFormularioSeccion(tarifarioId);
        this.renderizarTodo();
        return;
    }

    let par = this.m.itemPorIndice(tarifarioId, sel.gi, sel.ii);
    if (!par)
    {
        return;
    }
    let vs = this.m.variantesDe(par.it);
    let nombre = par.it.mostrar;
    if (vs.length > 0)
    {
        nombre += " (" + par.t.variantes[sel.v] + ")";
    }
    if (sel.guardar)
    {
        this.m.recordar(par.t, par.it, sel.v, sel.precio);
    }
    this.m.agregar(tarifarioId, nombre, sel.precio, sel.qty);
    this.v.resetearFormularioSeccion(tarifarioId);
    this.renderizarTodo();
};

Controlador.prototype.alCambiarCantidad = function(id, delta)
{
    this.m.cambiarCantidad(id, delta);
    this.renderizarTodo();
};

Controlador.prototype.alCambiarPrecio = function(id, nuevoPrecio)
{
    this.m.cambiarPrecio(id, nuevoPrecio);
    this.actualizarTotales();
};

Controlador.prototype.alQuitarLinea = function(id)
{
    this.m.quitar(id);
    this.renderizarTodo();
};

Controlador.prototype.alCambiarTaller = function()
{
    let campos = this.v.leerCampos();
    this.m.guardarTaller(campos.taller);
    this.actualizarTotales();
};

Controlador.prototype.alCambiarAlias = function()
{
    let campos = this.v.leerCampos();
    this.m.guardarAlias(campos.alias);
    this.actualizarTotales();
};

Controlador.prototype.alNuevo = function()
{
    this.m.limpiar();
    this.v.limpiarCamposCliente();
    this.v.aviso("");
    this.renderizarTodo();
};

Controlador.prototype.alResetearPrecios = function()
{
    this.m.olvidarPropios();
    this.refrescarTodosLosPrecios();
    this.actualizarTotales();
    this.v.aviso("Listo, volvieron los precios del tarifario.");
};

Controlador.prototype.alCopiar = async function()
{
    let texto = this.v.obtenerTextoMensaje();
    let ok = false;
    try
    {
        await navigator.clipboard.writeText(texto);
        ok = true;
    }
    catch (e)
    {
        ok = false;
    }
    if (!ok)
    {
        try
        {
            this.v.seleccionarMensajeParaCopia();
            ok = document.execCommand("copy");
        }
        catch (e)
        {
            ok = false;
        }
    }
    if (ok)
    {
        this.v.aviso("Texto copiado.");
    }
    else
    {
        this.v.aviso("No se pudo copiar. Mantené apretado el texto para seleccionarlo.");
    }
};

Controlador.prototype.renderizarTodo = function()
{
    let sectores = this.m.sectores();
    let datosLineas = [];
    let i;
    for (i = 0; i < sectores.length; i++)
    {
        datosLineas.push({
            id: sectores[i].id,
            nombre: sectores[i].nombre,
            lineas: this.m.delSector(sectores[i].id)
        });
    }
    this.v.renderLineas(datosLineas);
    this.actualizarTotales();
};

Controlador.prototype.actualizarTotales = function()
{
    let campos = this.v.leerCampos();
    let resumen = this.m.obtenerDatosResumen(campos);
    this.v.renderTotales(resumen);
};

window.addEventListener("DOMContentLoaded", function()
{
    let modelo = new Modelo();
    let vista = new Vista();
    new Controlador(modelo, vista);
});
