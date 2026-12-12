# DevJucs

Código com a precisão de uma planta técnica. A marca parte do desenho de engenharia: grelha, cotas, folhas e traço fino, com um único laranja a apontar o que importa.

## Princípios

- **Medir, não enfeitar.** Números de folha, cotas e coordenadas são reais ou não aparecem.
- **Um acento só.** O laranja (`color-secondary`) diz "está activo" ou "podes mexer aqui". Se está em todo o lado, não diz nada.
- **Papel sobre papel.** A profundidade vem de uma folha deslocada por trás, nunca de sombras, gradientes ou cantos redondos.
- **Desenhar em vez de surgir.** As linhas traçam-se, a tinta enche, as folhas afastam-se. Nada salta nem roda sem motivo.

## Voz

Português, directo e na primeira pessoa. Frases curtas e factos concretos: "Migrei um sistema de VB.NET para C#", não "profissional apaixonado por tecnologia". Trata-se o leitor por tu. Toques de código só na moldura, como `Status = CurrentStatus.Ready`, nunca no texto que alguém precisa de entender.

## Logo

O D e o J partilham a mesma haste: o J é a estrutura, o D apoia-se nela. O nome escreve-se "DevJucs", com D e J maiúsculos, e "Jucs" na cor do J.

- Horizontal (símbolo e nome) por omissão; só o símbolo abaixo de 100 px de largura; o nome sozinho onde o símbolo já aparece.
- Versão `papel` sobre fundos claros, `planta` sobre fundos escuros, `preto` e `branco` só para impressão a uma cor.
- Espaço livre à volta: a largura da haste do J. Tamanho mínimo do símbolo: 16 px.
- Não trocar as cores entre as letras, não inclinar, não contornar, não pôr sobre fotografias.

## Cor

Dois temas com os mesmos nomes. **Papel** é o tema de base; **planta** é a cópia heliográfica, azul com traço claro. Usar sempre os nomes, nunca os valores, para os dois temas funcionarem.

`color-label` é o cinzento mais claro permitido em texto. `color-outline` e `color-outline-variant` são para linhas.

## Tipografia

**Playfair Display** nos títulos: o traço grosso e fino lembra a pena de desenho. **IBM Plex Sans** em tudo o resto, incluindo etiquetas e cotas. Maiúsculas só em botões e rótulos curtos.

## Movimento

- `duration-fast` para cor, `duration-base` para folhas, `duration-slow` para entradas, `duration-draw` para o que se desenha.
- `ease-settle` por omissão, `ease-draw` para traço e tinta.
- Uma sequência forte por página, na abertura. O resto responde ao rato ou ao rolar.
- Quem pede menos movimento no sistema vê tudo parado e completo.

## Ícones

Traço fino, sem preenchimento, a partir de [Material Symbols Outlined](https://fonts.google.com/icons). Um ícone acompanha texto; sozinho, precisa de `aria-label`. Sem emojis.

## Acessibilidade

Texto com contraste mínimo de 4,5:1 nos dois temas, tudo o que se toca com 44 px (etiquetas em lista: 32 px), e contorno laranja visível ao navegar com o teclado.
