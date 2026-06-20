const estoque: Record<string, number> = {};

export function temEstoque(sku: string, qtd: number): boolean {
  return estoque[sku] >= qtd;
}

export function baixar(sku: string, qtd: number): void {
  estoque[sku] = estoque[sku] - qtd;
}
