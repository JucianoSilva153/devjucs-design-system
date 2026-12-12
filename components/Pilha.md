# Pilha de camadas

Vista explodida das camadas de um sistema. Escolher uma camada destaca-a; `toggle()` monta e separa as placas.

- De cima para baixo, do que se vê para o que suporta.
- Entre 2 e 6 camadas. Há traços prontos em `DRAWINGS`.

```html
<div id="pilha"></div>
<p id="legenda" aria-live="polite" style="margin: 0"></p>
<button type="button" class="dj-tag" id="montar">Montar ou separar</button>
```

```js
const layers = [
  { name: 'Frontend', drawing: DRAWINGS.ecra },
  { name: 'Backend', drawing: DRAWINGS.servicos },
  { name: 'Dados', drawing: DRAWINGS.tabela },
];
const { toggle } = stack(document.querySelector('#pilha'), layers, (index) => {
  document.querySelector('#legenda').textContent = layers[index].name;
});
document.querySelector('#montar').addEventListener('click', () => toggle());
```
