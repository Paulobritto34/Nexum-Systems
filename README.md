# NEXUM CORE Systems | Site institucional

O site apresenta o Nexum Inspect, o Nexum Fleet e o desenvolvimento de sistemas sob medida. É um site estático, sem etapa de build, com HTML, CSS, JavaScript e fontes locais.

| Página | Arquivo | Papel |
|---|---|---|
| Início | `index.html` | Apresenta o Inspect, seguido da oferta sob medida e de um acesso ao Fleet. |
| Nexum Inspect | `inspect/index.html` | Explica o atendimento de manutenção, da entrada à entrega. |
| Nexum Fleet | `fleet/index.html` | Apresenta a gestão de transporte coletivo: rotas, frota e passageiros, com roteirização como diferencial. |
| Identidade e componentes | `site/nexum-web.css` | Estilos comuns; ativos locais em `site/`. |

## Editar e conferir

Sirva a raiz do repositório com um servidor HTTP local (por exemplo, `python -m http.server 8000 --bind 127.0.0.1`) e abra `http://127.0.0.1:8000/`. Confira a home e as duas páginas de produto em computador e celular. Verifique teclado, links, caminhos relativos, modo de movimento reduzido e se os fluxos de demonstração continuam compreensíveis sem animações. O formulário da home apenas abre um rascunho no aplicativo de e-mail; não coleta os dados no site.

Ao mudar uma promessa, atualize a página do produto e o resumo da home se ele também for afetado. Mostre apenas telas que possam ser publicadas, com dados fictícios ou removidos. Identifique ilustrações como demonstração. Para o Inspect, mantenha a distinção entre o PWA pelo navegador e um APK; entre o código de acesso por e-mail e uma conta do cliente; e entre comprovante sem valor fiscal e nota fiscal.

Ao renovar os prints, capture a interface atual em ambiente de demonstração, sem usar contas ou dados reais. Confira a assinatura N-nexo no menu e no cabeçalho móvel. Use WebP, declare as dimensões reais no HTML e troque o parâmetro de versão da imagem para não exibir a anterior em cache. Preserve a atribuição do mapa.

## Como apresentar o Fleet

O Fleet é um sistema de gestão de transporte coletivo. O roteirizador integrado cria rotas do zero e simula otimizações nas rotas existentes, com revisão humana antes de aplicar mudanças. Frota, passageiros e embarques conectam o planejamento à operação; a medição fecha o fluxo. Use Diário de Bordo como nome do módulo Android do motorista.

O produto já recebe dados de localização por fontes compatíveis, como o GPS do celular ou tablet do veículo, rastreadores e integrações de telemetria. Confirme a compatibilidade e a cobertura antes de prometer uma instalação. Não anuncie rastreamento avulso como oferta pronta. A fonte técnica é o README do repositório do Fleet e os documentos de arquitetura e regras de negócio, em `docs/`.

## Publicação

O GitHub Pages está configurado para publicar a partir da raiz da branch `main`. Enviar uma branch de revisão ao GitHub não atualiza o site público. Confira o resultado antes de integrar na `main`. Use caminhos relativos para que as páginas também funcionem sob o prefixo do repositório.

Os arquivos `index.antes-*.html` são versões históricas e não participam da navegação atual.

## Identidade

Manrope e Inter; base azul-marinho `#142B45`, ação verde-petróleo sobre fundos claros e turquesa sobre fundos escuros. Use rótulos de texto para estados, foco visível, controles com área de toque adequada e animações que respeitem a preferência de movimento reduzido.

© NEXUM CORE Systems. Todos os direitos reservados.
