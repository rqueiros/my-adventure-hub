---
{
  "labels": {
    "title": "Editor de conteúdo",
    "subtitle": "Novo registo",
    "facet": "Faceta",
    "generate": "Gerar Markdown",
    "generating": "A gerar…",
    "copy": "Copiar bloco",
    "download": "Descarregar ficheiro completo",
    "snippet": "Bloco do novo registo",
    "complete": "Ficheiro completo",
    "copied": "Bloco copiado.",
    "copyError": "Não foi possível copiar. Selecione o bloco e copie manualmente.",
    "error": "Não foi possível gerar o ficheiro. Verifique os campos e tente novamente.",
    "duplicate": "Este identificador já existe. Escolha outro.",
    "invalid": "Verifique os campos assinalados.",
    "loading": "A carregar editor…",
    "loadError": "Não foi possível carregar o editor.",
    "retry": "Tentar novamente",
    "notice": "Editor local, sem acesso privado. Nenhum registo é publicado ou guardado no site.",
    "delivery": "Copie o bloco para a lista items: do ficheiro indicado, antes do último ---. Em alternativa, descarregue o ficheiro completo, reveja-o e envie-o por FTP para a pasta content/. Faça uma cópia de segurança antes de substituir o ficheiro.",
    "articles": "Os artigos científicos continuam a vir automaticamente do ORCID.",
    "destination": "Destino",
    "idNote": "O identificador tem de ser único dentro da faceta.",
    "imageNote": "Indique o caminho /images/... ou um endereço https. A imagem tem de ser enviada separadamente por FTP.",
    "unsaved": "Alterações por gerar",
    "new": "Limpar formulário"
  },
  "facets": [
    {
      "key": "books",
      "label": "Livros",
      "prefix": "b",
      "fields": [
        {
          "key": "id",
          "label": "Identificador",
          "type": "text",
          "required": true
        },
        {
          "key": "title",
          "label": "Título",
          "type": "text",
          "required": true
        },
        {
          "key": "date",
          "label": "Data",
          "type": "date",
          "required": true
        },
        {
          "key": "subtitle",
          "label": "Subtítulo / local",
          "type": "text",
          "required": false
        },
        {
          "key": "meta",
          "label": "Informação adicional",
          "type": "text",
          "required": false
        },
        {
          "key": "image",
          "label": "Imagem",
          "type": "text",
          "required": false
        },
        {
          "key": "url",
          "label": "Ligação",
          "type": "url",
          "required": false
        },
        {
          "key": "publisher",
          "label": "Editora",
          "type": "text",
          "required": false
        }
      ]
    },
    {
      "key": "events",
      "label": "Eventos",
      "prefix": "e",
      "fields": [
        {
          "key": "id",
          "label": "Identificador",
          "type": "text",
          "required": true
        },
        {
          "key": "title",
          "label": "Título",
          "type": "text",
          "required": true
        },
        {
          "key": "date",
          "label": "Data",
          "type": "date",
          "required": true
        },
        {
          "key": "subtitle",
          "label": "Subtítulo / local",
          "type": "text",
          "required": false
        },
        {
          "key": "meta",
          "label": "Informação adicional",
          "type": "text",
          "required": false
        },
        {
          "key": "image",
          "label": "Imagem",
          "type": "text",
          "required": false
        },
        {
          "key": "url",
          "label": "Ligação",
          "type": "url",
          "required": false
        },
        {
          "key": "kind",
          "label": "Categoria",
          "type": "select",
          "required": true,
          "options": [
            {
              "value": "seminar",
              "label": "Seminários / Palestras"
            },
            {
              "value": "workshop",
              "label": "Workshops"
            },
            {
              "value": "conference",
              "label": "Conferências"
            },
            {
              "value": "training",
              "label": "Formações"
            },
            {
              "value": "podcast",
              "label": "Podcasts"
            },
            {
              "value": "contest",
              "label": "Concursos"
            }
          ]
        }
      ]
    },
    {
      "key": "projects",
      "label": "Projetos",
      "prefix": "p",
      "fields": [
        {
          "key": "id",
          "label": "Identificador",
          "type": "text",
          "required": true
        },
        {
          "key": "title",
          "label": "Título",
          "type": "text",
          "required": true
        },
        {
          "key": "date",
          "label": "Data",
          "type": "date",
          "required": true
        },
        {
          "key": "subtitle",
          "label": "Subtítulo / local",
          "type": "text",
          "required": false
        },
        {
          "key": "meta",
          "label": "Informação adicional",
          "type": "text",
          "required": false
        },
        {
          "key": "image",
          "label": "Imagem",
          "type": "text",
          "required": false
        },
        {
          "key": "url",
          "label": "Ligação",
          "type": "url",
          "required": false
        }
      ]
    },
    {
      "key": "travels",
      "label": "Viagens",
      "prefix": "t",
      "fields": [
        {
          "key": "id",
          "label": "Identificador",
          "type": "text",
          "required": true
        },
        {
          "key": "title",
          "label": "Título",
          "type": "text",
          "required": true
        },
        {
          "key": "date",
          "label": "Data",
          "type": "date",
          "required": true
        },
        {
          "key": "subtitle",
          "label": "Subtítulo / local",
          "type": "text",
          "required": false
        },
        {
          "key": "meta",
          "label": "Informação adicional",
          "type": "text",
          "required": false
        },
        {
          "key": "image",
          "label": "Imagem",
          "type": "text",
          "required": false
        },
        {
          "key": "url",
          "label": "Ligação",
          "type": "url",
          "required": false
        },
        {
          "key": "country",
          "label": "País",
          "type": "text",
          "required": true
        },
        {
          "key": "continent",
          "label": "Continente",
          "type": "select",
          "required": true,
          "options": [
            {
              "value": "Europe",
              "label": "Europa"
            },
            {
              "value": "Asia",
              "label": "Ásia"
            },
            {
              "value": "Africa",
              "label": "África"
            },
            {
              "value": "North America",
              "label": "América do Norte"
            },
            {
              "value": "South America",
              "label": "América do Sul"
            },
            {
              "value": "Oceania",
              "label": "Oceânia"
            }
          ]
        },
        {
          "key": "lat",
          "label": "Latitude",
          "type": "number",
          "required": false,
          "min": -90,
          "max": 90
        },
        {
          "key": "lng",
          "label": "Longitude",
          "type": "number",
          "required": false,
          "min": -180,
          "max": 180
        }
      ]
    },
    {
      "key": "running",
      "label": "Corridas",
      "prefix": "r",
      "fields": [
        {
          "key": "id",
          "label": "Identificador",
          "type": "text",
          "required": true
        },
        {
          "key": "title",
          "label": "Título",
          "type": "text",
          "required": true
        },
        {
          "key": "date",
          "label": "Data",
          "type": "date",
          "required": true
        },
        {
          "key": "subtitle",
          "label": "Subtítulo / local",
          "type": "text",
          "required": false
        },
        {
          "key": "meta",
          "label": "Informação adicional",
          "type": "text",
          "required": false
        },
        {
          "key": "image",
          "label": "Imagem",
          "type": "text",
          "required": false
        },
        {
          "key": "url",
          "label": "Ligação",
          "type": "url",
          "required": false
        },
        {
          "key": "distance",
          "label": "Distância",
          "type": "select",
          "required": true,
          "options": [
            {
              "value": "10K",
              "label": "10K"
            },
            {
              "value": "21K",
              "label": "21K"
            },
            {
              "value": "42K",
              "label": "42K"
            }
          ]
        },
        {
          "key": "time",
          "label": "Tempo (hh:mm:ss ou mm:ss)",
          "type": "text",
          "required": true,
          "pattern": "(?:\\d+:)?[0-5]\\d:[0-5]\\d"
        }
      ]
    },
    {
      "key": "opinion",
      "label": "Opinião",
      "prefix": "o",
      "fields": [
        {
          "key": "id",
          "label": "Identificador",
          "type": "text",
          "required": true
        },
        {
          "key": "title",
          "label": "Título",
          "type": "text",
          "required": true
        },
        {
          "key": "date",
          "label": "Data",
          "type": "date",
          "required": true
        },
        {
          "key": "subtitle",
          "label": "Subtítulo / local",
          "type": "text",
          "required": false
        },
        {
          "key": "meta",
          "label": "Informação adicional",
          "type": "text",
          "required": false
        },
        {
          "key": "image",
          "label": "Imagem",
          "type": "text",
          "required": false
        },
        {
          "key": "url",
          "label": "Ligação",
          "type": "url",
          "required": false
        },
        {
          "key": "magazine",
          "label": "Publicação",
          "type": "text",
          "required": false
        },
        {
          "key": "body",
          "label": "Texto completo",
          "type": "textarea",
          "required": true
        }
      ]
    },
    {
      "key": "others",
      "label": "Outros",
      "prefix": "x",
      "fields": [
        {
          "key": "id",
          "label": "Identificador",
          "type": "text",
          "required": true
        },
        {
          "key": "title",
          "label": "Título",
          "type": "text",
          "required": true
        },
        {
          "key": "date",
          "label": "Data",
          "type": "date",
          "required": true
        },
        {
          "key": "subtitle",
          "label": "Subtítulo / local",
          "type": "text",
          "required": false
        },
        {
          "key": "meta",
          "label": "Informação adicional",
          "type": "text",
          "required": false
        },
        {
          "key": "image",
          "label": "Imagem",
          "type": "text",
          "required": false
        },
        {
          "key": "url",
          "label": "Ligação",
          "type": "url",
          "required": false
        },
        {
          "key": "kind",
          "label": "Categoria",
          "type": "select",
          "required": true,
          "options": [
            {
              "value": "arguicao",
              "label": "Arguições"
            },
            {
              "value": "supervision",
              "label": "Orientações"
            },
            {
              "value": "jury",
              "label": "Júris"
            },
            {
              "value": "committee",
              "label": "Comissões de Programa"
            },
            {
              "value": "editorial",
              "label": "Conselhos Editoriais"
            },
            {
              "value": "organization",
              "label": "Organização de Eventos"
            },
            {
              "value": "other",
              "label": "Outros"
            }
          ]
        },
        {
          "key": "role",
          "label": "Papel / função",
          "type": "text",
          "required": false
        }
      ]
    },
    {
      "key": "upcoming",
      "label": "Próximas atividades",
      "prefix": "u",
      "fields": [
        {
          "key": "id",
          "label": "Identificador",
          "type": "text",
          "required": true
        },
        {
          "key": "title",
          "label": "Título",
          "type": "text",
          "required": true
        },
        {
          "key": "date",
          "label": "Data",
          "type": "date",
          "required": true
        },
        {
          "key": "subtitle",
          "label": "Subtítulo / local",
          "type": "text",
          "required": false
        },
        {
          "key": "meta",
          "label": "Informação adicional",
          "type": "text",
          "required": false
        },
        {
          "key": "image",
          "label": "Imagem",
          "type": "text",
          "required": false
        },
        {
          "key": "url",
          "label": "Ligação",
          "type": "url",
          "required": false
        },
        {
          "key": "facet",
          "label": "Faceta da atividade",
          "type": "select",
          "required": true,
          "options": [
            {
              "value": "books",
              "label": "Livros"
            },
            {
              "value": "articles",
              "label": "Artigos"
            },
            {
              "value": "events",
              "label": "Eventos"
            },
            {
              "value": "projects",
              "label": "Projetos"
            },
            {
              "value": "travels",
              "label": "Viagens"
            },
            {
              "value": "running",
              "label": "Corridas"
            },
            {
              "value": "opinion",
              "label": "Opinião"
            },
            {
              "value": "others",
              "label": "Outros"
            }
          ]
        }
      ]
    },
    {
      "key": "formacoes",
      "label": "Formações",
      "prefix": "f",
      "fields": [
        {
          "key": "id",
          "label": "Identificador",
          "type": "text",
          "required": true
        },
        {
          "key": "title",
          "label": "Título",
          "type": "text",
          "required": true
        },
        {
          "key": "image",
          "label": "Imagem",
          "type": "text",
          "required": false
        },
        {
          "key": "hours",
          "label": "Horas",
          "type": "number",
          "required": true,
          "min": 1
        },
        {
          "key": "synopsis",
          "label": "Sinopse",
          "type": "textarea",
          "required": true
        },
        {
          "key": "topics",
          "label": "Tópicos (um por linha)",
          "type": "lines",
          "required": true
        }
      ]
    }
  ]
}
---
