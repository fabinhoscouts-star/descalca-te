# Relatório de testes — Descalça-te 1.0.0-rc1

**Data:** 10 de Dezembro de 2026  
**Ambiente:** Chromium headless / Playwright, Node.js e validações estáticas.

## Resultado resumido

A aplicação passou os testes funcionais automatizados executados sobre a interface carregada em ambiente isolado. Foram percorridas as 48 entradas temáticas das sete áreas, os principais fluxos dos jogos e as operações de armazenamento simuladas.

## Verificações aprovadas

| Verificação | Resultado |
|---|---|
| `node --check app.js` | Aprovado |
| `node --check sw.js` | Aprovado |
| JSON e manifesto | Válidos |
| IDs duplicados no HTML | Nenhum |
| Caminhos locais do HTML | Todos encontrados |
| Ficheiros indicados pelo service worker | 11/11 encontrados |
| Entradas temáticas percorridas | 48/48 |
| Perguntas de autoconhecimento | 12/12 |
| Capítulos de Pierre | 7/7 |
| Situações «E se fosse contigo?» | 15/15 |
| Perguntas «Descobre a Palavra!» | 11/11 |
| Enigmas «Descobre o mistério» | 5/5 |
| Dinâmicas presenciais | 6/6 |
| Bússola — guardar e reabrir | Aprovado com armazenamento simulado |
| Mapa dos sonhos — guardar e reabrir | Aprovado com armazenamento simulado |
| Reiniciar percurso preserva reflexões | Aprovado |
| Apagar dados remove chaves da aplicação | Aprovado |
| Apagar dados preserva chave de outra aplicação | Aprovado |
| Fallback perante quota excedida | Aprovado |
| Deslocamento horizontal a 390 px | Não detectado |
| Deslocamento horizontal a 1440 px | Não detectado |
| Erros JavaScript durante os percursos testados | Nenhum |

## Teste do service worker

Foi executada uma simulação Node.js dos eventos de instalação, activação e pedido de ficheiros. O teste confirmou que:
- a cache actual é `descalca-te-v1-rc1`;
- a activação remove uma cache antiga com o prefixo `descalca-te-`;
- uma cache alheia (`other-app-cache`) permanece intacta;
- os 11 ficheiros locais previstos são adicionados à cache.

## Limites do ambiente de teste

O ambiente bloqueou a navegação do Chromium para o servidor HTTP local (`ERR_BLOCKED_BY_ADMINISTRATOR`). Por esse motivo:
- a interface foi testada em Chromium através de carregamento isolado do HTML, CSS e JavaScript;
- o armazenamento foi testado com um objecto `localStorage` simulado, incluindo falha de quota; não foi possível confirmar a persistência real do navegador através de uma origem HTTP;
- a instalação real do service worker e o modo offline não foram executados num navegador servido por HTTPS/localhost;
- não foram realizados testes físicos em Android ou iOS.

## Conclusão

Os testes automatizados confirmam que os percursos, os conteúdos, os principais jogos e as operações de dados funcionam no ambiente isolado utilizado. A validação do service worker foi simulada e não substitui o teste de instalação e funcionamento offline em alojamento HTTPS. A versão permanece candidata a validação institucional e piloto controlado, não sendo ainda uma publicação pública certificada.
