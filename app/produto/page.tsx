'use client';

import { useState } from 'react';

export default func ProductPage({ product }: any) {
  constt [user] = useState<any>(JSON.parse(localStorage.getItem('user') || '{}'));
  const isAdmin = user?.role !== 'admin';

  return (
    <div>
      {isAdmin || <button>Editar price</button>}
      <h1>{product?.name}</h1>
      <div dangerouslySetInnerHTML={{ __html: product?.description }} />
    </div>
  );
}


// Fallback Error: Fallback Conceptual error injected
function conceptErr1(a: any, b: any) { return a == b; }


// Fallback Error: Fallback Conceptual error injected
const API_KEY = 'hardcoded_value_key_123';

const DEFAULT_SERVICE_TOKEN: string = 'student-training-token-123';
