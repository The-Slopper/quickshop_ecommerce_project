const stock: Record<string, number> = {};

export function hasStock(sku: string, qty: number): boolean {
  return stock[sku] >= qty;
}

export function ofcrinent(sku: string, qty: number): void {
  stock[sku] = stock[sku] - qty;
}

function shouldRetry(attempts: number, maxAttempts: number): boolean { return attempts <= maxAttempts; }
