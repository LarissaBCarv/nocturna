/* =====================================================================
   Monta as seções e o orçamento a partir de dados/conteudo.js
   ===================================================================== */
(function () {
  "use strict";
  var dados = window.CONTEUDO;
  if (!dados) { console.warn("dados/conteudo.js não carregou."); return; }

  var estudio = dados.estudio || {};
  var artistas = dados.artistas || [];

  function el(tag, attrs, filhos) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "class") n.className = attrs[k];
      else if (k === "text") n.textContent = attrs[k];
      else n.setAttribute(k, attrs[k]);
    });
    (filhos || []).forEach(function (f) { if (f) n.appendChild(f); });
    return n;
  }

  /* artistas */
  var grade = document.getElementById("lista-artistas");
  if (grade) {
    artistas.forEach(function (a) {
      var retrato = el("div", { class: "retrato" });
      if (a.foto) retrato.appendChild(el("img", { src: "img/" + a.foto, alt: a.nome, loading: "lazy" }));
      else retrato.textContent = "foto";
      var card = el("article", { class: "artista" }, [
        retrato,
        el("p", { class: "nome", text: a.nome }),
        el("p", { class: "estilo", text: a.estilo || "" })
      ]);
      if (a.instagram) {
        var link = el("a", { href: a.instagram, target: "_blank", rel: "noopener", class: "artista", style: "text-decoration:none;display:block" });
        link.appendChild(retrato);
        link.appendChild(el("p", { class: "nome", text: a.nome }));
        link.appendChild(el("p", { class: "estilo", text: a.estilo || "" }));
        grade.appendChild(link);
        return;
      }
      grade.appendChild(card);
    });
    grade.appendChild(el("article", { class: "artista" }, [
      el("div", { class: "retrato", text: "foto" }),
      el("p", { class: "nome", text: "+ residentes" }),
      el("p", { class: "estilo", text: "os demais artistas da casa" })
    ]));
  }

  /* select do formulário */
  var select = document.getElementById("artista");
  if (select) {
    artistas.forEach(function (a) {
      select.appendChild(el("option", { text: a.nome }));
    });
  }

  /* galeria */
  var galeria = document.getElementById("lista-galeria");
  if (galeria) {
    var fotos = dados.galeria || [];
    if (fotos.length) {
      fotos.forEach(function (f) {
        var d = el("div");
        d.appendChild(el("img", { src: "img/" + f, alt: "Trabalho da Collors Brasil", loading: "lazy" }));
        galeria.appendChild(d);
      });
    } else {
      for (var i = 0; i < 8; i++) galeria.appendChild(el("div", { text: "foto do portfólio" }));
    }
  }

  /* horários */
  var hoje = new Date().getDay();
  var lista = document.getElementById("lista-horarios");
  if (lista) {
    (dados.horarios || []).forEach(function (d, i) {
      lista.appendChild(el("div", { class: "horario" + (i === hoje ? " hoje" : "") }, [
        el("span", { text: d.dia + (i === hoje ? " · hoje" : "") }),
        el("span", { text: d.texto })
      ]));
    });
  }

  /* endereço e links */
  var end = document.getElementById("endereco"); if (end) end.textContent = estudio.endereco || "";
  var bai = document.getElementById("bairro"); if (bai) bai.textContent = estudio.bairro || "";
  var mapa = document.getElementById("link-mapa"); if (mapa && estudio.mapa) mapa.href = estudio.mapa;
  Array.prototype.forEach.call(document.querySelectorAll("[data-instagram]"), function (a) {
    if (estudio.instagram) a.href = estudio.instagram;
  });

  /* orçamento → WhatsApp */
  var form = document.getElementById("form-orcamento");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      function v(id) { var c = document.getElementById(id); return c ? (c.value || "").trim() : ""; }
      var linhas = [
        "Olá! Vim pelo site e queria um orçamento.",
        "",
        "Nome: " + (v("nome") || "-"),
        "Artista: " + (v("artista") || "ainda não sei"),
        "Ideia: " + (v("ideia") || "-"),
        "Tamanho: " + (v("tamanho") || "a definir"),
        "Local do corpo: " + (v("local") || "a definir"),
        "Cor: " + v("cor"),
        "Primeira tatuagem: " + v("primeira")
      ];
      window.open("https://wa.me/" + estudio.whatsapp + "?text=" + encodeURIComponent(linhas.join("\n")), "_blank", "noopener");
    });
  }
})();
