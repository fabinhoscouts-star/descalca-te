# Relatório de testes — Descalça-te 1.0.0-rc2

**Data:** 10 de Dezembro de 2026  
**Revisão:** integração da galeria institucional e emblema oficial.

## Validações concluídas
| Verificação | Resultado |
|---|---|
| `node --check app.js` | Aprovado |
| `node --check sw.js` | Aprovado |
| JSON e manifesto | Válidos |
| Ficheiros da galeria | 29/29 extraídos |
| Emblema original no cabeçalho | Integrado |
| Ícones PWA 192/512 | Criados a partir do emblema fornecido |
| Imagens referidas pela galeria | Caminhos encontrados |
| Recursos locais pré-cacheados | Caminhos encontrados |
| Integridade do ZIP | Verificada após empacotamento |

## Tentativa de teste em navegador
Foi tentada a abertura da aplicação com Chromium/Playwright, tanto por servidor local como por `file://`. O ambiente bloqueou ambas as navegações com `ERR_BLOCKED_BY_ADMINISTRATOR`. Não é, por isso, possível declarar nesta revisão que os percursos foram testados em navegador. O teste funcional de interface, PWA, actualização e modo offline fica para o computador/telemóvel de teste da equipa.

## Limitações ainda abertas
- Rever as legendas e a selecção final de fotografias com a responsável institucional.
- Confirmar consentimentos e direitos de imagem para a finalidade e público da aplicação.
- Rever as cinco perguntas complementares de «Descobre a Palavra!».
- Recuperar/validar o banco institucional completo de «Mito ou verdade!» (16 afirmações).
- Validar conteúdos, testemunhos, nomes e contactos.
- Testar instalação PWA e funcionamento offline em HTTPS, Android e iOS.
- Rever acessibilidade, salvaguarda de menores e privacidade antes da publicação pública.

**Conclusão:** pacote técnico preparado para teste controlado. Não equivale a aprovação de publicação pública.
