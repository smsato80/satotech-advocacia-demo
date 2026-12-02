# Manual de Personalização — ST-ADV-001

Tempo de referência: a personalização completa de um novo cliente leva de 1 a 2 horas de trabalho técnico (ver estimativa detalhada no relatório de entrega).

## Passo a passo
1. **Dados**: preencher `config.js` — nomeCompleto, nomeMarca, oabTexto/oabCurto, telefoneExibicao, whatsappNumero (só números), email, cidade, uf, endereco, redesSociais.
2. **Áreas**: editar a lista `areas` no `config.js` (título + descrição curta por área). A página remonta a lista automaticamente.
3. **Cores**: ajustar `cores` no `config.js` (verdeProfundo, verdeEscuro, dourado, marfim, tinta). As variáveis são aplicadas ao CSS na abertura da página.
4. **Logo**: substituir `assets/monograma.webp` e `assets/monograma-icn.png` pela marca do cliente, mantendo os nomes de arquivo. O favicon é `assets/favicon.png`.
5. **Foto**: salvar a fotografia profissional autorizada como `assets/foto-profissional.jpg`, preencher `fotoProfissional` no `config.js` e inserir o bloco `<figure class="about-photo">` indicado no comentário da seção Sobre do `index.html`. Nunca usar foto de WhatsApp nem imagem gerada da pessoa.
6. **SEO**: ajustar `seo.titulo` e `seo.descricao` no `config.js` e as meta tags OG no `index.html` (URL e imagem do novo domínio).
7. **Virada oficial** (somente com aprovação do cliente): `demonstracao: false`, remover a barra e o selo de demonstração, remover o noindex e o Disallow do `robots.txt`, criar `sitemap.xml` com o domínio oficial e validar o conteúdo jurídico com o cliente (Provimento 205/2021 da OAB).
8. **Testes antes de entregar**: conferir 320, 360, 390, 430, 1280, 1440 e 1920 px; clicar em todos os links e botões; conferir console sem erros; validar WhatsApp e e-mail reais em aparelho de teste.

## O que NÃO fazer
- Não publicar número de OAB, depoimentos, estatísticas ou especializações sem confirmação documental do cliente.
- Não reutilizar dados, fotos ou textos de outro cliente neste template.
