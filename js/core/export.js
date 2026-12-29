/* Exportación local de resultados de minijuegos. */
(function (G) {
  "use strict";

  function descargar(nombre, contenido, tipo) {
    const blob = contenido instanceof Blob
      ? contenido
      : new Blob([contenido], { type: tipo || "application/octet-stream" });
    const url = URL.createObjectURL(blob);
    const enlace = document.createElement("a");
    enlace.href = url;
    enlace.download = nombre;
    document.body.appendChild(enlace);
    enlace.click();
    enlace.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function historial() {
    return G.core.storage.getGameHistory();
  }

  function exportarJson() {
    const datos = {
      app: "Guatiní",
      exportado: new Date().toISOString(),
      resultados: historial()
    };
    descargar("guatini-resultados.json", JSON.stringify(datos, null, 2), "application/json;charset=utf-8");
  }

  function exportarCsv() {
    const filas = [["fecha", "juego", "aciertos", "puntuacion", "record"]];
    historial().forEach(r => filas.push([
      r.fecha, r.juego, r.aciertos, r.puntuacion, r.record
    ]));
    const contenido = "\ufeff" + filas.map(fila => fila.map(v => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")).join("\r\n");
    descargar("guatini-resultados.csv", contenido, "text/csv;charset=utf-8");
  }

  G.core.exportar = { descargar, historial, exportarJson, exportarCsv };
})(window.Guatini);
