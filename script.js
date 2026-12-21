(function () {
  const CENTRO = [-22.5231, -44.1042];
  const estado = { categoria: "todos", periodo: "dia" };

  // Mapa com OpenStreetMap (gratuito, sem API key)
  const mapa = L.map("mapa", { zoomControl: false }).setView(CENTRO, 14);
  L.control.zoom({ position: "topright" }).addTo(mapa);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    maxZoom: 19
  }).addTo(mapa);
  const camada = L.layerGroup().addTo(mapa);

  const ROTULO = { atencao: "Ponto de atenção", seguro: "Ponto seguro / apoio" };
  const PERIODO_TXT = { dia: "Dia", noite: "Noite", ambos: "Dia e noite" };

  function criarIcone(p, destacar) {
    const classes = ["pino", p.tipo];
    if (p.noturno && estado.periodo === "noite") classes.push("noturno", "pulsa");
    return L.divIcon({
      className: "",
      html: `<div class="${classes.join(" ")}"><span>${p.icone}</span></div>`,
      iconSize: [34, 34], iconAnchor: [17, 34], popupAnchor: [0, -34]
    });
  }

  function popup(p) {
    return `<span class="pop-tag ${p.tipo}">${ROTULO[p.tipo]}</span>
      <div class="pop-tit">${p.nome}</div>
      <div class="pop-desc">${p.desc}</div>
      <div class="pop-meta">🕒 ${p.horario}<br>Relevante: ${PERIODO_TXT[p.periodo]}</div>
      <div class="pop-ficticio">Dado fictício de demonstração</div>`;
  }

  function visivel(p) {
    const catOk = estado.categoria === "todos" || p.tipo === estado.categoria;
    const perOk = p.periodo === "ambos" || p.periodo === estado.periodo;
    return catOk && perOk;
  }

  function render() {
    camada.clearLayers();
    let n = 0;
    PONTOS.filter(visivel).forEach(p => {
      L.marker([p.lat, p.lng], { icon: criarIcone(p), title: p.nome, alt: p.nome })
        .bindPopup(popup(p)).addTo(camada);
      n++;
    });
    document.getElementById("contagem").textContent = n + (n === 1 ? " ponto exibido" : " pontos exibidos");
  }

  function aplicarPeriodo() {
    const noite = estado.periodo === "noite";
    document.body.classList.toggle("noite", noite);
    document.getElementById("dica-periodo").textContent = noite
      ? "Modo noite: alertas de iluminação precária e áreas isoladas aparecem em destaque."
      : "Mostrando os pontos relevantes durante o dia.";
  }

  // Filtros
  document.querySelectorAll(".grupo").forEach(grupo => {
    grupo.addEventListener("click", e => {
      const btn = e.target.closest(".chip");
      if (!btn) return;
      grupo.querySelectorAll(".chip").forEach(c => c.classList.remove("ativo"));
      btn.classList.add("ativo");
      estado[grupo.dataset.grupo] = btn.dataset.valor;
      if (grupo.dataset.grupo === "periodo") aplicarPeriodo();
      render();
    });
  });

  // Painel recolhível no celular
  const painel = document.getElementById("painel");
  const btnPainel = document.getElementById("btn-painel");
  btnPainel.addEventListener("click", () => {
    const aberto = painel.classList.toggle("aberto");
    btnPainel.setAttribute("aria-expanded", aberto);
  });
  mapa.on("click", () => { painel.classList.remove("aberto"); btnPainel.setAttribute("aria-expanded", "false"); });

  // Modal "Chegando agora?"
  const modal = document.getElementById("modal");
  const abrir = () => { modal.hidden = false; document.getElementById("fechar-modal").focus(); };
  const fechar = () => { modal.hidden = true; };
  document.getElementById("btn-guia").addEventListener("click", abrir);
  document.getElementById("fechar-modal").addEventListener("click", fechar);
  modal.addEventListener("click", e => { if (e.target === modal) fechar(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) fechar(); });

  render();
})();