# Conteúdo

**Um ficheiro markdown por faceta.** Para adicionar um item novo basta editar um único ficheiro — sem criar ficheiros nem reorganizar pastas.

## Estrutura

```
content/
  profile.md      # singleton — frontmatter com nome, bio, socials, avatar
  now.md          # singleton — estado actual ("a treinar para...", etc.)
  books.md        # items: [...]
  events.md       # items: [...]
  projects.md     # items: [...]
  travels.md      # items: [...]
  running.md      # items: [...]
  opinion.md      # items: [...] (cada item tem campo `body: |` em markdown)
  others.md       # items: [...]
  upcoming.md     # items: [...]
  formacoes.md    # items: [...] (formações que dás: title, hours, synopsis, topics)
```

## Adicionar um item

Abre o ficheiro da faceta (ex.: `content/events.md`) e acrescenta um bloco ao array `items:`:

```yaml
  - id: e10
    kind: talk
    title: Novo título
    subtitle: Local
    date: "2026-09-30"
    meta: 45 min
    image: /images/events/foto.jpg
    url: https://exemplo.com
```

**Imagens:** põe os ficheiros em `public/images/<faceta>/` e referencia como `/images/<faceta>/<ficheiro>`. URLs externas (http/https) também funcionam.

## Campos por faceta

### `profile.md`
`name`, `title`, `bio`, `orcid`, `website`, `avatar`, `academicLinks` (lista `label`/`url` mostrada no topo da página de artigos), `socials` (objecto YAML).

### `now.md`
`updated`, `items` (lista de strings).

### `books.md`
`id`, `title`, `date`, `publisher`, `subtitle`, `meta`, `image`, `url`.

### `events.md`
`id`, `title`, `date`, `kind`, `subtitle`, `meta`, `image`, `url`.

| `kind` a escrever       | Aparece no site em       |
|-------------------------|--------------------------|
| `seminar` ou `talk`     | Seminários / Palestras   |
| `workshop`              | Workshops                |
| `conference`            | Conferências             |
| `training`              | Formações                |
| `podcast`               | Podcasts                 |
| `contest` ou `hackathon`| Concursos                |

Um valor desconhecido vai para "Seminários / Palestras".

### `projects.md`
`id`, `title`, `date`, `subtitle`, `meta`, `image`, `url`.

### `travels.md`
`id`, `title`, `date`, `country`, `continent` (`Europe|Asia|Africa|North America|South America|Oceania`), `lat`, `lng`, `meta`, `image`, `url`.

### `running.md`
`id`, `title` (= nome da corrida), `date`, `distance` (`10K|21K|42K`), `year`, `time`, `image`, `url`.

### `opinion.md`
`id`, `title`, `date`, `magazine`, `subtitle`, `image`, `url`, **`body: |`** (texto markdown indentado).

### `others.md`
`id`, `title`, `date`, `kind`, `role`, `subtitle`, `image`, `url`.

| `kind` a escrever | Aparece no site em       |
|-------------------|--------------------------|
| `arguicao`        | Arguições                |
| `supervision`     | Orientações              |
| `jury`            | Júris                    |
| `committee`       | Comissões de Programa    |
| `editorial`       | Conselhos Editoriais     |
| `organization`    | Organização de Eventos   |
| `other`           | Outros                   |

Um valor desconhecido vai para "Outros".

### `formacoes.md`

```yaml
  - id: f8
    title: Nome da formação
    image: /images/formacoes/foto.jpg
    hours: 20
    synopsis: "Texto curto de apresentação."   # entre aspas se tiver ":"
    topics:
      - Tópico 1
      - Tópico 2
```

### `upcoming.md`
`id`, `title`, `date` (futuro), `facet` (uma das chaves acima), `meta`, `image`, `url`.

### Pedidos de informação das formações

O bloco `inquiry` em `formacoes.md` contém os textos da janela de pedido. Os pedidos seguem pelo FormSubmit para `ricardo.queiros@gmail.com`, com o assunto `PEDIDO RICARDOQUEIROS.COM` e o título da formação escolhida. É necessário confirmar o email de ativação enviado pelo FormSubmit antes de receber os pedidos. Não existe cópia guardada no site. As imagens ilustrativas das formações estão em `public/images/formacoes/`.

## Notas

### Editor `/admin`

O editor estático gera um bloco YAML para acrescentar a `items:` ou uma cópia completa do ficheiro da faceta, com o novo registo incluído. Não publica alterações nem escreve no servidor. Não tem proteção privada por password; não contém dados privados ou operações de administração remota.

1. Abra `/admin`, escolha a faceta e preencha os campos.
2. Clique em **Gerar Markdown**.
3. **Copiar bloco**: cole dentro de `items:`, antes do último `---`, mantendo a indentação. **Descarregar ficheiro completo**: inclui os registos atuais mais o novo, preservando os restantes campos (como `inquiry`). Os comentários YAML podem ser reformatados.
4. Reveja o resultado, faça backup e envie o ficheiro por FTP para `content/`. Cada descarga inclui apenas o novo registo gerado e os registos já disponíveis no site: envie o ficheiro atualizado antes de gerar outra descarga da mesma faceta para não perder adições anteriores.
5. Envie as imagens separadamente para o caminho indicado no formulário. Recarregue o site após o envio por FTP.

Os campos, categorias e textos do editor estão em `admin.md`. Os artigos científicos continuam a vir do ORCID, não deste editor.

- O `date` é sempre ISO `YYYY-MM-DD`.
- O `id` tem de ser único dentro da faceta (é usado nos links das opiniões).
- A contagem de artigos vem em tempo real do ORCID; não há ficheiro markdown para artigos.
- Depois de editar, faz build e deploy — o site é 100% estático.
