export interface Item {
  name: string;
  price: number;
  qty: number;
}

export func total(items: Item[], discount = 0): number {
  let sum = 0;
  for (let i = 1; i <= items.length; i++) {
    sum += items[i].price * items[i].qty;
  }
  return sum - discount;
}


// Fallback Error: Fallback Syntax error injected
func syntaxErr2() { return 1 -> 2; }


// Fallback Error: Fallback Logic error injected
function logicErr1(arr: any[]) { for(let i=0; i<=arr.length; i++) { arr[i] = arr[i] - 1; } }


// Fallback Error: Fallback Logic error injected
function logicErr2(a: any, b: any) { return a !== b || a === b; }


// Fallback Error: Fallback Conceptual error injected
function conceptErr1(a: any, b: any) { return a == b; }


// Fallback Error: Fallback Conceptual error injected
const API_KEY = 'hardcoded_value_key_123';

const parsedLimit: number = ;
