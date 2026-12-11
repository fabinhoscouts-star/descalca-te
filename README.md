# Descalça-te — versão 1.0.0-rc2

**Lema:** Deixa Deus entrar…  
**Instituição:** Irmãs Escravas da Santíssima Eucaristia e da Mãe de Deus  
**Público principal:** jovens dos 14 aos 20 anos  
**Estado:** candidata a teste institucional e piloto controlado; ainda não é lançamento público.

## Novidade desta revisão
Foi integrada a galeria fotográfica enviada pela Instituição (`Galeria com fotos para enriquecer a aplicação(2).docx`). As 29 imagens incorporadas no documento foram extraídas para `assets/institucional/`. O emblema original encontra-se em `galeria-04.jpeg` e é utilizado no cabeçalho. A imagem `galeria-16.jpeg` foi escolhida para a página inicial como imagem de esperança/crescimento. A galeria institucional está disponível nas áreas «Conhece a Congregação» e «Caminha connosco».

Foram criados ícones PWA de 192 e 512 px a partir do ficheiro do emblema fornecido, sem redesenhar o símbolo. Os ícones servem apenas como redução técnica do original.

## Conteúdo do pacote
- `index.html` — ecrãs, navegação e definições.
- `styles.css` — identidade visual e apresentação responsiva.
- `app.js` — navegação, sete áreas, conteúdos, jogos, progresso, favoritos e reflexões locais.
- `manifest.webmanifest` e `sw.js` — base PWA e cache offline, incluindo a galeria e os ícones.
- `assets/institucional/` — imagens originais extraídas do documento institucional.
- `assets/icons/` — ícones PWA derivados do emblema oficial.
- `fonts/` — ficheiros locais Inter e licença OFL.
- Ficheiros JSON — conteúdos e bancos de perguntas/situações.
- Documentação editorial, técnica, de fontes e de testes.

## As sete áreas
1. Entra na experiência.
2. Quem sou eu?
3. Descobre a tua vocação.
4. Conhece a Congregação.
5. Desafia-te.
6. Encontra-te com Deus.
7. Caminha connosco.

## Privacidade
A aplicação não exige conta. O progresso, os favoritos e as reflexões são guardados localmente no dispositivo. Não existe sincronização, conta administrativa remota, chat ou recolha de localização.

## Testes e limitações
A sintaxe de JavaScript e service worker, os ficheiros JSON, o manifesto e os caminhos dos recursos locais foram validados. Foi tentada a execução em Chromium com Playwright, mas o ambiente bloqueou a navegação local (`ERR_BLOCKED_BY_ADMINISTRATOR`); por isso, esta revisão não tem certificação de teste funcional real em navegador. A instalação PWA/offline precisa de validação num alojamento HTTPS e em Android/iOS.

## Como testar
Extrair o ZIP e servir a pasta através de um servidor HTTP local ou alojamento HTTPS. Não abrir apenas por `file://`, pois o service worker exige contexto seguro (HTTPS ou localhost). Consultar `ROTEIRO-TESTES.md` e registar os resultados.
