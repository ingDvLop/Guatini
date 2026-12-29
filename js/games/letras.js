/* ============================================================
   Juego de letras: construir el nombre del ave.
   Recibe la caja donde pintar y la función resolver del motor.
   ============================================================ */
(function (G) {
  "use strict";

  const { $, $$, esc } = G.core.dom;
  const { desordenar, norm } = G.core.utils;

  function montar(caja, nombre, resolver) {
    const slotsEl = $("#slots", caja);
    const fichasEl = $("#fichas", caja);

    // Un slot por carácter; los espacios son separadores fijos
    const slots = [];
    for (const ch of nombre) {
      if (ch === " ") slots.push({ tipo: "espacio" });
      else slots.push({ tipo: "letra", ch, valor: null, revelada: false, ficha: null });
    }

    const fichas = desordenar(
      nombre.replace(/\s/g, "").split("").map((ch, i) => ({ ch, i, usada: false }))
    );

    let bloqueado = false;

    const completo = () => slots.every(s => s.tipo === "espacio" || s.valor !== null);

    const pistasUsadas = () => $$(".slot.revelada", slotsEl).length;

    const terminar = () => {
      bloqueado = true;
      const construido = slots.map(s => s.tipo === "espacio" ? " " : s.valor).join("");
      const ok = norm(construido) === norm(nombre);
      const pistas = pistasUsadas();
      const t = G.core.i18n.t;
      const extra = ok && pistas
        ? " " + t(pistas === 1 ? "withHintsOne" : "withHintsMany", { n: pistas })
        : "";
      resolver(ok, ok ? Math.max(4, 10 - 2 * pistas) : 0, extra);
    };

    function render() {
      slotsEl.innerHTML = slots.map((s, i) => s.tipo === "espacio"
        ? `<span class="slot espacio"></span>`
        : `<span class="slot ${s.revelada ? "revelada" : s.valor !== null ? "llena" : "vacia"}" data-i="${i}">${esc(s.valor ?? "")}</span>`
      ).join("");

      fichasEl.innerHTML = fichas.map((f, i) =>
        `<button class="ficha" data-i="${i}" ${f.usada ? "disabled" : ""}>${esc(f.ch)}</button>`
      ).join("");

      if (bloqueado) return;

      // Quitar una letra colocada
      $$(".slot[data-i]", slotsEl).forEach(el =>
        el.addEventListener("click", () => {
          const i = Number(el.dataset.i);
          if (slots[i].revelada || slots[i].valor === null) return;
          fichas[slots[i].ficha].usada = false;
          slots[i].valor = null;
          slots[i].ficha = null;
          render();
        })
      );

      // Colocar una ficha en el primer hueco libre
      $$(".ficha", fichasEl).forEach(el =>
        el.addEventListener("click", () => {
          const i = Number(el.dataset.i);
          if (fichas[i].usada) return;
          const hueco = slots.findIndex(s => s.tipo === "letra" && s.valor === null && !s.revelada);
          if (hueco === -1) return;
          slots[hueco].valor = fichas[i].ch;
          slots[hueco].ficha = i;
          fichas[i].usada = true;
          render();
          if (completo()) terminar();
        })
      );
    }

    $("#btn-pista", caja).addEventListener("click", () => {
      if (bloqueado) return;
      const hueco = slots.findIndex(s => s.tipo === "letra" && s.valor === null && !s.revelada);
      if (hueco === -1) return;
      const ficha = fichas.find(f => !f.usada && f.ch === slots[hueco].ch);
      if (ficha) ficha.usada = true;
      slots[hueco].valor = slots[hueco].ch;
      slots[hueco].revelada = true;
      render();
      if (completo()) terminar();
    });

    render();
  }

  G.games.letras = { montar };
})(window.Guatini);
