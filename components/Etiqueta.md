# Etiqueta

Uma tecnologia, um tema, um filtro. Em `<span>` só informa; em `<button>` abre ou filtra, e ganha o canto marcado.

- Seleccionada: `aria-pressed="true"`.
- `.dj-tag--bracket` dentro de texto ou de experiências; a normal em listas.

```html
<div style="display: flex; flex-wrap: wrap; gap: 8px">
  <span class="dj-tag">SQLite</span>
  <button type="button" class="dj-tag" aria-pressed="false">Angular</button>
  <button type="button" class="dj-tag" aria-pressed="true">C#</button>
  <span class="dj-tag dj-tag--bracket">Docker</span>
</div>
```
