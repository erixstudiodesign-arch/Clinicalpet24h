# Clinical Pet 24h — site em português do Brasil

Página institucional do **Clinical Pet 24h**, hospital veterinário 24 horas em Caruaru (PE), com identidade visual inspirada no perfil [@clinicalpet24h](https://www.instagram.com/clinicalpet24h/). Desenvolvida com HTML, CSS e JavaScript puros, sem etapa de build.

## Como abrir

1. Mantenha `index.html`, `styles.css`, `script.js` e a pasta `assets/` juntos.
2. Abra `index.html` no navegador.
3. Não é necessário instalar dependências nem executar nenhum processo de build.

## Estrutura

- `index.html`: conteúdo e estrutura semântica da página em português do Brasil.
- `styles.css`: sistema visual com tokens de cor, layout mobile-first (celular, tablet e desktop), estados de foco visíveis e suporte a `prefers-reduced-motion`.
- `script.js`: menu móvel acessível, modal de agendamento e galeria ampliada com foco preso e restaurado, formulário que abre o WhatsApp com a mensagem pronta, destaque do link ativo e ano automático no rodapé.
- `assets/`: imagens otimizadas em WebP e a logomarca em SVG.
  - `logo-clinical-pet.svg`: versão horizontal da marca, para uso em documentos e redes sociais.
  - `hero-dog-royal.webp` e `hero-dog-royal-560.webp`: imagem principal em duas variantes responsivas, carregadas via `srcset`, com a plaqueta da coleira ajustada ao azul royal da paleta.
  - `clinic-entry-1.webp` e `clinic-entry-2.webp`: entradas da clínica, recortadas das fotos originais para remover a placa da marca antiga.
  - `services-pets-royal.webp`: ilustração de cão e gato com o azul ajustado à paleta.

## Cores

A paleta foi amostrada da imagem de referência do perfil: rosa vibrante `#e6125f`, azul royal `#4858f8`, dourado `#ffc526` e creme quente, sobre tons escuros de ameixa. Os tokens ficam no início de `styles.css` e todos os pares de texto usados na página atendem ao contraste mínimo WCAG AA.

## Contato e agendamento

Os dados de contato vêm do perfil da clínica: endereço na R. José Anselmo de Lira, 262 — Maurício de Nassau, Caruaru (PE), CEP 55012-540, e WhatsApp (81) 99848-4715. O atendimento é divulgado como 24 horas, e a lista de serviços inclui consultas, vacinação, cirurgia, internação, laboratório, tomografia, odontologia e emergência 24 horas, acompanhando os destaques do perfil.

O formulário do modal de agendamento não tem backend: ao enviar, o site valida os campos e abre o WhatsApp com a mensagem já preenchida para o número da clínica. Se nada abrir, o usuário pode ligar para o mesmo número. Para receber os envios em um servidor, conecte o formulário a um backend ou serviço de formulários.

## Observações

- As fontes Nunito Sans e Caveat são carregadas do Google Fonts quando há conexão; há fontes alternativas locais caso estejam indisponíveis.
- A logomarca foi recriada em SVG a partir da imagem fornecida. A versão horizontal usa as fontes do sistema quando aberta fora do site.
- As fotos da equipe e da galeria são ilustrativas, provenientes do material original do site; substitua-as por fotos reais da clínica quando estiverem disponíveis.
- O link do Facebook no rodapé aponta provisoriamente para `https://www.facebook.com/`; troque o `href` em `index.html` pelo perfil real da clínica. O Instagram já aponta para `@clinicalpet24h`.
