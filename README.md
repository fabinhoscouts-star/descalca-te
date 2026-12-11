# Descalça-te — versão 1.0.0-rc4

**Lema:** Deixa Deus entrar…  
**Instituição:** Irmãs Escravas da Santíssima Eucaristia e da Mãe de Deus  
**Público principal:** jovens dos 14 aos 20 anos  
**Estado:** candidata a teste institucional e piloto controlado; ainda não é lançamento público.

## Revisão rc4

- texto de acolhimento da página inicial dividido em duas linhas para melhorar a leitura;
- imagem principal substituída por uma ilustração de um pé descalço num caminho;
- QR Code estático incluído para abrir o endereço público da aplicação;
- opção de instalação PWA apresentada nas Definições, com instruções para navegadores sem instalação automática;
- cache do service worker actualizada para rc4 e novos recursos incluídos.
Nesta revisão foram corrigidos os caminhos dos recursos depois de se confirmar que os ficheiros estão na raiz do repositório:
- imagens institucionais: `galeria-01.jpeg` a `galeria-29.jpeg`;
- ícones PWA: `emblema-192.png` e `emblema-512.png`;
- fontes: `Inter-Regular.otf`, `Inter-Bold.otf` e `Inter-ExtraBold.otf`.

Foram actualizados `index.html`, `styles.css`, `app.js`, `manifest.webmanifest` e `sw.js`. A cache do service worker passou para rc4 para forçar a renovação dos recursos guardados.

## Estrutura actual
Os ficheiros principais e os recursos visuais encontram-se na raiz do repositório:
- `index.html` — ecrãs, navegação e definições.
- `styles.css` — identidade visual e apresentação responsiva.
- `app.js` — navegação, sete áreas, conteúdos, jogos, progresso, favoritos e reflexões locais.
- `manifest.webmanifest` e `sw.js` — configuração PWA e cache offline.
- `galeria-01.jpeg` a `galeria-29.jpeg` — fotografias institucionais.
- `emblema-192.png` e `emblema-512.png` — ícones PWA derivados do emblema.
- `Inter-*.otf` — fontes locais Inter.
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

## Estado dos testes
A correcção dos caminhos foi confirmada através da leitura dos ficheiros actualizados no GitHub. Isto não substitui um teste de execução num navegador. A instalação PWA, o funcionamento offline, a navegação, os formulários e os conteúdos precisam de validação em alojamento HTTPS e em Android/iOS.

O ambiente de trabalho anterior não permitiu concluir o teste funcional em Chromium. Por isso, não se declara nesta revisão que a aplicação passou os testes funcionais.

## Como testar
Publicar a pasta raiz num alojamento HTTPS. Não abrir apenas por `file://`, pois o service worker exige contexto seguro (HTTPS ou localhost). Seguir o `ROTEIRO-TESTES.md` e registar os resultados.
