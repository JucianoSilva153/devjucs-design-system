# Campo

Campo de formulário desenhado só com a margem esquerda e a linha de baixo, como uma cota.

- O nome do campo fica sempre visível, nunca só no `placeholder`.
- Erro: `aria-invalid="true"` no campo e a explicação em `.dj-field__error`, ligada por `aria-describedby`.

```html
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 24px">
  <label class="dj-field">Nome<input type="text" value="Juciano Silva" /></label>
  <label class="dj-field">
    Link
    <input type="text" value="devjucs" aria-invalid="true" aria-describedby="erro-link" />
    <span class="dj-field__error" id="erro-link">Começa por https://</span>
  </label>
</div>
```
