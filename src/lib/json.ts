// JSON para pôr dentro de <script type="application/json" set:html={...}>.
// JSON.stringify não escapa '<', então um texto com "</script>" fecharia a tag antes da hora.
// Os escapes \u003c, \u003e e \u0026 continuam JSON válido: JSON.parse devolve o texto original.

export function jsonSeguro(valor: unknown): string {
  return JSON.stringify(valor)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}
