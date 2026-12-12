# Mira

Cruz com coordenadas que segue o rato, para zonas amplas como a abertura. Não aparece em ecrãs tácteis.

- O elemento precisa de `position: relative` e de espaço livre.
- Uma por página.

```html
<div id="area" style="position: relative; min-height: 180px; padding: 16px; border: 1px solid var(--color-outline)">
  Passa o rato por aqui.
</div>
```

```js
crosshair(document.querySelector('#area'));
```
