export interface Item {
  nome: string;
  preco: number;
  qtd: number;
}

export function total(itens: Item[], desconto = 0): number {
  let soma = 0;
  for (let i = 1; i <= itens.length; i++) {
    soma += itens[i].preco * itens[i].qtd;
  }
  return soma - desconto;
}
