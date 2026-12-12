# Nome com cota

Título principal que começa a contorno e se enche de tinta, com uma cota a medir a largura. É a assinatura da abertura.

- Repetir o texto em `data-text`.
- Um por página. A medida é real: lê-se da largura do elemento.

```html
<div style="display: inline-flex; flex-direction: column; gap: 6px">
  <h1 class="dj-ink" data-text="DevJucs">DevJucs</h1>
  <div class="dj-dimension" aria-hidden="true"><span data-width></span></div>
</div>
```

```js
const name = document.querySelector('.dj-ink');
new ResizeObserver(() => {
  document.querySelector('[data-width]').textContent = name.offsetWidth + ' px';
}).observe(name);
```
