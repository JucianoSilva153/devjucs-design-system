# Linha do tempo

Percurso em que a linha se pinta à medida que se lê. `scrollProgress()` actualiza `--progress` e marca com `.is-reached` o que já foi alcançado.

- Do mais recente para o mais antigo.

```html
<ol class="dj-timeline" style="--progress: 0.5">
  <li class="is-reached">
    <h3 class="dj-text-card-title" style="margin: 0 0 8px">Software Developer</h3>
    <span class="dj-status">09/2025 - Presente</span>
  </li>
  <li>
    <h3 class="dj-text-card-title" style="margin: 0 0 8px">Desenvolvedor .NET</h3>
    <span class="dj-status">05/2025 - 10/2025</span>
  </li>
</ol>
```
