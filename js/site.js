/* =====================================================================
   NOCTURNA TATTOO STUDIO
   Montagem dinâmica das seções e formulário de orçamento.
   Projeto demonstrativo com dados fictícios.
   ===================================================================== */

(function () {
  "use strict";

  var dados = window.CONTEUDO;

  if (!dados) {
    console.warn("NOCTURNA: dados/conteudo.js não carregou.");
    return;
  }

  var estudio = dados.estudio || {};
  var artistas = dados.artistas || [];

  var nome = estudio.nome || "NOCTURNA";
  var cidade = estudio.cidade || "";
  var uf = estudio.uf || "";

  /* ---------- Nome, cidade e inicial (um lugar só: dados/conteudo.js) ---------- */

  function preencher(seletor, texto, caixaAlta) {
    Array.prototype.forEach.call(
      document.querySelectorAll(seletor),
      function (n) {
        n.textContent = caixaAlta ? texto.toUpperCase() : texto;
      },
    );
  }

  preencher("[data-nome]", nome, true);
  preencher("[data-inicial]", nome.charAt(0), true);
  preencher("[data-cidade]", cidade, true);
  preencher("[data-uf]", uf, true);

  /* ---------- Utilitário para criação de elementos ---------- */

  function el(tag, attrs, filhos) {
    var n = document.createElement(tag);

    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "class") {
        n.className = attrs[k];
      } else if (k === "text") {
        n.textContent = attrs[k];
      } else {
        n.setAttribute(k, attrs[k]);
      }
    });

    (filhos || []).forEach(function (f) {
      if (f) n.appendChild(f);
    });

    return n;
  }

  /* ---------- Artistas ---------- */

  var grade = document.getElementById("lista-artistas");

  if (grade) {
    artistas.forEach(function (a) {
      var retrato = el("div", { class: "retrato" });

      if (a.foto) {
        retrato.appendChild(
          el("img", {
            src: "img/" + a.foto,
            alt: "Retrato de " + a.nome,
            loading: "lazy",
          }),
        );
      } else {
        retrato.appendChild(
          el("span", {
            class: "retrato-placeholder",
            text: nome.charAt(0).toUpperCase(),
          }),
        );
      }

      var card = el("article", { class: "artista" }, [
        retrato,
        el("p", { class: "nome", text: a.nome }),
        el("p", { class: "estilo", text: a.estilo || "" }),
      ]);

      if (a.instagram) {
        var link = el("a", {
          href: a.instagram,
          target: "_blank",
          rel: "noopener noreferrer",
          class: "artista-link",
        });

        link.appendChild(card);
        grade.appendChild(link);
      } else {
        grade.appendChild(card);
      }
    });

    /* Card complementar */
    grade.appendChild(
      el("article", { class: "artista artista-extra" }, [
        el("div", { class: "retrato retrato-extra" }, [
          el("span", { text: "+" }),
        ]),
        el("p", { class: "nome", text: "Novos talentos" }),
        el("p", {
          class: "estilo",
          text: "Conheça nossa equipe",
        }),
      ]),
    );
  }

  /* ---------- Select de artistas no formulário ---------- */

  var select = document.getElementById("artista");

  if (select) {
    artistas.forEach(function (a) {
      select.appendChild(
        el("option", {
          value: a.nome,
          text: a.nome,
        }),
      );
    });
  }

  /* ---------- Galeria ---------- */

  var galeria = document.getElementById("lista-galeria");

  if (galeria) {
    var fotos = dados.galeria || [];

    if (fotos.length) {
      fotos.forEach(function (f, i) {
        var item = el("div", {
          class: "galeria-item",
        });

        item.appendChild(
          el("img", {
            src: "img/" + f,
            alt: "Trabalho artístico de " + nome + " - " + (i + 1),
            loading: "lazy",
          }),
        );

        galeria.appendChild(item);
      });
    } else {
      var estilos = [
        "BLACKWORK",
        "DARK ART",
        "FINE LINE",
        "ORNAMENTAL",
        "REALISMO",
        "BLACK & GREY",
        "NEO TRADITIONAL",
        "CUSTOM DESIGN",
      ];

      estilos.forEach(function (estilo, i) {
        galeria.appendChild(
          el(
            "div",
            {
              class: "galeria-placeholder galeria-placeholder-" + (i + 1),
            },
            [
              el("span", {
                class: "galeria-numero",
                text: "0" + (i + 1),
              }),
              el("span", {
                class: "galeria-estilo",
                text: estilo,
              }),
            ],
          ),
        );
      });
    }
  }

  /* ---------- Horários ---------- */

  var hoje = new Date().getDay();
  var lista = document.getElementById("lista-horarios");

  if (lista) {
    (dados.horarios || []).forEach(function (d, i) {
      var ehHoje = i === hoje;

      lista.appendChild(
        el(
          "div",
          {
            class: "horario" + (ehHoje ? " hoje" : ""),
          },
          [
            el("span", {
              text: d.dia + (ehHoje ? " · hoje" : ""),
            }),
            el("span", {
              text: d.texto,
            }),
          ],
        ),
      );
    });
  }

  /* ---------- Endereço e redes sociais ---------- */

  var end = document.getElementById("endereco");
  if (end) {
    end.textContent = estudio.endereco || "";
  }

  var bai = document.getElementById("bairro");
  if (bai) {
    bai.textContent = [cidade, uf].filter(Boolean).join(" · ");
  }

  var mapa = document.getElementById("link-mapa");

  /* Sem link, o botão some (nunca fica um botão que não leva a lugar nenhum) */
  var blocoMapa = document.getElementById("acoes-mapa");

  if (mapa) {
    if (estudio.mapa) {
      mapa.href = estudio.mapa;
    } else if (blocoMapa) {
      blocoMapa.style.display = "none";
    }
  }

  var blocoInstagram = document.getElementById("acoes-instagram");

  if (blocoInstagram && !estudio.instagram) {
    blocoInstagram.style.display = "none";
  }

  /* ---------- Logo (opcional) ---------- */

  var logo = document.getElementById("logo-manifesto");
  var assinatura = document.getElementById("assinatura-nome");

  if (logo && estudio.logo) {
    logo.src = "img/" + estudio.logo;
    logo.alt = "Logotipo " + nome;
    logo.hidden = false;
    if (assinatura) assinatura.style.display = "none";
  }
  var logoRodape = document.getElementById("footer-logo");

  if (logoRodape && estudio.logo) {
    logoRodape.src = "img/" + estudio.logo;
    logoRodape.alt = "Logotipo " + nome;
    logoRodape.hidden = false;

    ["footer-simbolo", "footer-nome", "footer-subtitulo"].forEach(
      function (id) {
        var n = document.getElementById(id);
        if (n) n.style.display = "none";
      },
    );
  }

  Array.prototype.forEach.call(
    document.querySelectorAll("[data-instagram]"),
    function (a) {
      if (estudio.instagram) {
        a.href = estudio.instagram;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      } else {
        a.removeAttribute("href");
      }
    },
  );

  /* ---------- Orçamento via WhatsApp ---------- */

  var form = document.getElementById("form-orcamento");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      function v(id) {
        var campo = document.getElementById(id);
        return campo ? (campo.value || "").trim() : "";
      }

      if (!estudio.whatsapp) {
        alert(
          "Este é um formulário demonstrativo de " +
            nome +
            ". " +
            "O contato para orçamento será disponibilizado em breve.",
        );
        return;
      }

      var linhas = [
        "Olá! Vim pelo site da " +
          nome +
          " e gostaria de solicitar um orçamento.",
        "",
        "NOME: " + (v("nome") || "-"),
        "ARTISTA: " + (v("artista") || "Ainda não escolhi"),
        "IDEIA DA TATUAGEM: " + (v("ideia") || "-"),
        "TAMANHO: " + (v("tamanho") || "A definir"),
        "LOCAL DO CORPO: " + (v("local") || "A definir"),
        "PREFERÊNCIA DE COR: " + (v("cor") || "Não informado"),
        "PRIMEIRA TATUAGEM: " + (v("primeira") || "Não informado"),
      ];

      var mensagem = encodeURIComponent(linhas.join("\n"));

      var url = "https://wa.me/" + estudio.whatsapp + "?text=" + mensagem;

      window.open(url, "_blank", "noopener,noreferrer");
    });
  }
})();
