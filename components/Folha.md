# Folha

O cartão da marca: uma folha de papel com outra por trás. Ao passar o rato afastam-se e a de trás fica laranja.

- `.is-selected` mantém a folha de trás laranja sem o rato.
- Não pôr folhas dentro de folhas.
- O interior já traz 24 px de margem.

```html
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 28px">
  <div class="dj-sheet">
    <article>
      <h3 class="dj-text-card-title" style="margin: 0 0 8px">DevJucs</h3>
      <p style="margin: 0">Site público e painel de administração próprio.</p>
    </article>
  </div>
  <div class="dj-sheet is-selected">
    <article>
      <h3 class="dj-text-card-title" style="margin: 0 0 8px">Seleccionada</h3>
      <p style="margin: 0">A folha de trás fica em destaque.</p>
    </article>
  </div>
</div>
```
