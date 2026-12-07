# Tinta para Azulejo | Criando Cores

Landing page oficial da **Tinta para Azulejo Criando Cores**: https://tintaparaazulejo.com.br

Site 100% estático (HTML5 + CSS3 + JavaScript puro). Não precisa de Node.js, banco de dados nem etapa de compilação para ser publicado. Funciona no GitHub Pages, no Cloudflare Pages ou em qualquer hospedagem estática.

---

## 1. Estrutura de arquivos

```
index.html                     Landing page (CSS minificado embutido no <head>)
404.html                       Página de erro personalizada
politica-de-privacidade.html   Política de Privacidade (noindex)
termos-de-uso.html             Termos de Uso (noindex)
robots.txt                     Libera a indexação e aponta o sitemap
sitemap.xml                    Sitemap com a URL canônica e as imagens do produto
favicon.svg / favicon.png      Ícones do site
apple-touch-icon.png           Ícone para iOS
CNAME                          Domínio personalizado do GitHub Pages
.nojekyll                      Desativa o Jekyll no GitHub Pages
_headers                       Cache (usado só no Cloudflare Pages)
tools/minify.py                Gera os arquivos .min e atualiza o CSS embutido
assets/
  css/style.css                CSS original (edite este)
  css/style.min.css            CSS minificado (usado pelas páginas internas)
  js/script.js                 JavaScript original (edite este)
  js/script.min.js             JavaScript minificado (usado no site)
  icons/icones.svg             Cópia de referência dos ícones SVG embutidos no index.html
  images/
    logo/                      Logomarca oficial Criando Cores (WebP e PNG)
    produtos/                  31 cores (800 px e versão -480 px) + imagem de compartilhamento
    miniaturas/                31 miniaturas de 120 px usadas no seletor de cores
    antes-depois/              Simulações ilustrativas do comparador
    ambientes/                 Fotos de ambientes (ilustrativas)
    brindes/                   Produto com o rolinho de espuma de 5cm
```

---

## 2. Manutenção

### Trocar os links de compra
Os links estão em dois lugares:

1. **`assets/js/script.js`**, no objeto `STORES` (configuração central: o script aplica a URL a todos os botões com `data-store`).
2. **`index.html`**: os mesmos links estão escritos nos botões, para funcionar sem JavaScript e para os buscadores. Use "Localizar e substituir" no editor:
   - Shopee: `https://s.shopee.com.br/9AQWeZONUS`
   - Mercado Livre: `https://meli.la/24yXV47`

Depois de editar o `script.js`, gere o arquivo minificado (ver abaixo).

### Adicionar um novo marketplace no futuro
1. Em `STORES` (`script.js`), inclua, por exemplo: `amazon: { nome: 'Amazon', url: 'https://...', ativo: true }`.
2. No `index.html`, crie os botões com `data-store="amazon"` e `data-local="<seção>"`, e adicione uma classe de cor no `style.css` (como `.btn-shopee`).
3. Lojas com `ativo: false` têm seus botões removidos automaticamente; nenhum botão inativo é exibido.

### Editar CSS ou JavaScript
Edite `assets/css/style.css` ou `assets/js/script.js` e rode, na raiz do projeto:

```bash
python3 tools/minify.py
```

O script (sem dependências) gera `style.min.css` e `script.min.js` e atualiza o CSS embutido no `index.html` (bloco `<style id="css">`). Se preferir não rodar o script, troque o bloco `<style id="css">…</style>` por `<link rel="stylesheet" href="assets/css/style.css">` (perde um pouco de performance).

### Adicionar ou trocar uma cor
1. Coloque a imagem em `assets/images/produtos/tinta-para-azulejo-<cor>.webp` (800 px) e `-480.webp` (480 px), e a miniatura de 120 px em `assets/images/miniaturas/`.
2. No `index.html`, duplique um item `<li><button class="sw" ...>` do catálogo, ajustando `data-cor`, `data-nome` e `--c` (cor hexadecimal da amostra).
3. Atualize o JSON-LD (`hasVariant`), a resposta "Quais são as cores disponíveis?" do FAQ, a lista de imagens do `sitemap.xml` e o número de cores nos textos.

### Link direto para uma cor
`https://tintaparaazulejo.com.br/#cor-verde-oliva` abre o catálogo com a cor já selecionada.

### Trocar as imagens de antes e depois
As imagens atuais são **simulações ilustrativas** (identificadas na página). Quando houver fotos reais de clientes autorizadas, substitua os arquivos de `assets/images/antes-depois/` mantendo os nomes e o formato 2:3 (por exemplo, 800 × 1200 px), tirando as fotos de antes e depois do mesmo ângulo. Depois, ajuste o texto de aviso da seção.

### Avaliações de clientes
A seção de avaliações não foi publicada porque não há avaliações verificáveis e autorizadas para reprodução. Para incluí-la, use somente avaliações reais com autorização, e só adicione `AggregateRating` ao JSON-LD se as notas estiverem visíveis na página.

---

## 3. Eventos de conversão (Google Analytics 4)

Nenhum script de rastreamento é carregado por padrão. O `script.js` já dispara estes eventos em `window.dataLayer` (e em `gtag()`, se existir):

| Evento | Quando | Parâmetros |
|---|---|---|
| `clique_shopee` | Clique em botão da Shopee | `marketplace`, `cor_selecionada`, `localizacao_botao`, `produto` |
| `clique_mercado_livre` | Clique em botão do Mercado Livre | idem |
| `selecao_cor` | Seleção de cor no catálogo | `cor_selecionada` |
| `ampliar_imagem` | Ampliação da imagem do produto | `cor_selecionada` |
| `visualizar_ficha_tecnica` | Ficha técnica aparece na tela | — |
| `interacao_antes_depois` | Uso do comparador | `ambiente` |
| `abrir_faq` | Abertura de uma pergunta | `pergunta` |

Para ativar o GA4: crie a propriedade, copie o snippet `gtag.js` com o seu ID `G-XXXXXXX` e cole antes de `</head>` no `index.html`. Pela LGPD, avalie implementar um banner de consentimento (Consent Mode) e atualize a Política de Privacidade.

---

## 4. Publicação no GitHub Pages com domínio pela Cloudflare

### 4.1 Criar o repositório e enviar os arquivos
1. Em https://github.com/new, crie um repositório (ex.: `tintaparaazulejo`), público.
2. Envie **o conteúdo desta pasta** para a raiz do repositório (pelo botão "Add file > Upload files" ou via Git):

```bash
git init
```

```bash
git add .
```

```bash
git commit -m "Landing page Tinta para Azulejo"
```

```bash
git branch -M main
```

```bash
git remote add origin https://github.com/SEU-USUARIO/tintaparaazulejo.git
```

```bash
git push -u origin main
```

### 4.2 Habilitar o GitHub Pages
1. No repositório: **Settings > Pages**.
2. Em *Build and deployment*, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`. Salve.
3. Em *Custom domain*, informe `tintaparaazulejo.com.br` (o arquivo `CNAME` já contém esse domínio).

### 4.3 Configurar o DNS na Cloudflare
Siga a documentação oficial do GitHub ("Managing a custom domain for your GitHub Pages site"). Na Cloudflare, em **DNS > Records**, crie:

| Tipo | Nome | Conteúdo |
|---|---|---|
| A | `@` | 185.199.108.153 |
| A | `@` | 185.199.109.153 |
| A | `@` | 185.199.110.153 |
| A | `@` | 185.199.111.153 |
| CNAME | `www` | `SEU-USUARIO.github.io` |

Opcional (IPv6): registros AAAA para `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153` e `2606:50c0:8003::153`. Confira sempre os IPs atuais na documentação do GitHub.

Recomendado: verifique o domínio na sua conta do GitHub (**Settings > Pages > Verified domains**) para evitar sequestro de domínio.

### 4.4 HTTPS
1. Na primeira configuração, deixe os registros como **DNS only** (nuvem cinza) até o GitHub emitir o certificado, e então marque **Enforce HTTPS** em Settings > Pages.
2. Depois, se quiser usar o CDN da Cloudflare, ative o proxy (nuvem laranja) e em **SSL/TLS** use o modo **Full (strict)**. Nunca use "Flexible", que causa redirecionamento em loop.
3. Em **SSL/TLS > Edge Certificates**, ative *Always Use HTTPS*.

### 4.5 Cache e compressão na Cloudflare (com proxy ativo)
- A Cloudflare já aplica compressão Brotli/Gzip automaticamente aos arquivos de texto.
- Em **Caching > Cache Rules**, crie uma regra para `URI Path starts with /assets/` com *Edge TTL* e *Browser TTL* longos (ex.: 1 mês). Como os nomes dos arquivos não mudam a cada versão, faça **Caching > Configuration > Purge Cache** após cada atualização.
- Opcional: redirecione `www.tintaparaazulejo.com.br` para o domínio sem `www` com uma *Redirect Rule* (301).
- Se publicar no **Cloudflare Pages** em vez do GitHub Pages, o arquivo `_headers` já define o cache automaticamente.

### 4.6 Google Search Console
1. Acesse https://search.google.com/search-console e adicione a propriedade **Domínio** `tintaparaazulejo.com.br`.
2. Verifique pelo registro TXT na Cloudflare (DNS > Add record > TXT, com o valor fornecido pelo Google). Se preferir verificar por metatag, cole-a no local indicado no `<head>` do `index.html`.
3. Em **Sitemaps**, envie `https://tintaparaazulejo.com.br/sitemap.xml`.
4. Em **Inspeção de URL**, informe `https://tintaparaazulejo.com.br/` e clique em **Solicitar indexação**.
5. Repita o envio do sitemap no **Bing Webmaster Tools** (é possível importar direto do Search Console).

### 4.7 Testes após a publicação
- PageSpeed Insights: https://pagespeed.web.dev/ (teste mobile e desktop).
- Teste de resultados avançados: https://search.google.com/test/rich-results
- Validador Schema.org: https://validator.schema.org/

---

## 5. Recomendações
- Rode o PageSpeed Insights após cada alteração relevante.
- Substitua as simulações de antes e depois por fotos reais assim que possível.
- Mantenha a ficha técnica alinhada aos anúncios oficiais; se algo mudar no anúncio, atualize a página, o FAQ e o JSON-LD.
- Preços e estoque não são exibidos de propósito (mudam com frequência nos marketplaces).
