# Relatório de alterações — Descalça-te 1.0.0-rc1

## 1. Integração de conteúdos
- Foram estruturados os três temas de acolhimento.
- Foram preservados os seis temas de «Quem sou eu?» e os sete de «Descobre a tua vocação».
- Foram integrados sete temas para «Conhece a Congregação», sete para «Encontra-te com Deus» e seis para «Caminha connosco».
- Os conteúdos institucionais foram redigidos com base nas páginas oficiais indicadas no ficheiro `FONTES-E-DIREITOS.md`.
- Foi criado o ficheiro `CONTEUDOS-COMPLEMENTARES.json` para inventário e revisão.
- Foi criado `AUTOCONHECIMENTO-12-PERGUNTAS.json` com o banco de perguntas recuperado do documento original.
- Foram integradas as 15 situações do documento-base em «E se fosse contigo?», com opções, consequência, referência bíblica e reflexão.
- Foram acrescentadas as seis dinâmicas presenciais previstas: conhecer-nos, reconhecer os dons, aprender a escutar, construir pontes, ser comunidade e missão em conjunto.

## 2. Experiências e funcionamento
- A bússola foi alinhada com as quatro direcções: Norte — valores; Este — dons; Sul — necessidades; Oeste — próximo passo.
- Foi integrado o jogo «Quem sou eu?» com as 12 perguntas do documento-base, em quatro dimensões, e compromisso pessoal final.
- A história interactiva de Pierre foi reestruturada para acompanhar o enredo original da Avó Pardal, da pitangueira e dos idosos.
- Foram acrescentadas cinco perguntas complementares à ronda «Descobre a Palavra!», passando a 11 no total; estas cinco ficam identificadas para revisão institucional.
- Foram corrigidos estados de resposta repetida no jogo «Mito ou verdade?».
- Foram recuperadas as respostas guardadas no mapa dos sonhos, próximo passo, bússola e compromisso de equipa.
- Foram reforçadas as associações entre etiquetas e campos de formulário.
- Foi acrescentado tratamento de texto dinâmico com escape HTML em dados guardados que são apresentados na interface.
- A opção de apagar todos os dados passa também a reconhecer as chaves `supplemental_`.

## 3. Dados e privacidade
- O apagamento total actua apenas sobre chaves identificadas da aplicação; não utiliza `localStorage.clear()`.
- O reinício do percurso continua separado do apagamento total e preserva reflexões.
- Foi acrescentado aviso visível quando o navegador bloqueia o armazenamento.
- A aplicação esclarece que o armazenamento local não é encriptado e que o apagamento de dados pessoais não elimina a cache offline.

## 4. PWA
- Cache actualizada para `descalca-te-v1-rc1`.
- A limpeza de caches permanece limitada ao prefixo `descalca-te-`.
- Os ficheiros JSON complementares são incluídos na cache.
- O manifesto foi actualizado com idioma, âmbito e categorias.
- Foi removido o pedido remoto a Google Fonts e incluída a família Inter localmente com licença, melhorando o funcionamento offline.
- Não foram inventados ícones nem emblema alternativo. O manifesto permanece sem ícones até integração do emblema/ficheiro gráfico aprovado.

## 5. Verificações a executar nesta entrega
- `node --check app.js`
- `node --check sw.js`
- validação de JSON e manifesto
- integridade do ZIP
- teste automatizado em Chromium via Playwright: navegação, conteúdos, formulários, persistência local, jogos, definições e responsividade.
- teste do service worker em localhost e verificação de caches de terceiros.

## 6. Limites conhecidos
- «Mito ou verdade?» contém seis afirmações, pois o conjunto aprovado de 16 não foi recuperado integralmente.
- O emblema oficial e as fotografias da galeria não foram integrados por indisponibilidade dos bytes originais extraíveis neste ambiente.
- A área administrativa, autenticação, backend e sincronização continuam desactivados.
- A política de privacidade final e os requisitos legais carecem de aprovação da entidade responsável.
- A validação em navegador não substitui o piloto em telemóveis reais.

## 7. Classificação da versão
**Candidata a validação institucional e piloto controlado (1.0.0-rc1).** Não é ainda uma publicação pública institucional.
