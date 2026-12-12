# Botão

Botão que se levanta e mostra a folha laranja por baixo. O invólucro `.dj-btn` é a folha; o `<button>` ou `<a>` fica lá dentro.

- Um só `.dj-btn--primary` por zona da página. Com `.dj-btn--grow` cresce em vez de se levantar.
- Texto curto, com verbo: "Baixar CV", "Guardar".
- `<a>` para ir a algum lado, `<button>` para fazer alguma coisa.

```html
<div style="display: flex; flex-wrap: wrap; gap: 16px">
  <span class="dj-btn dj-btn--primary dj-btn--grow"><button type="button">Guardar</button></span>
  <span class="dj-btn"><a href="#">GitHub</a></span>
  <span class="dj-btn"><button type="button" disabled>A guardar</button></span>
</div>
```
