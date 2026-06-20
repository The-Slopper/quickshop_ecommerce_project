'use client';

import { useState } from 'react';

export default function ProdutoPage({ produto }: any) {
  const [usuario] = useState<any>(JSON.parse(localStorage.getItem('user') || '{}'));
  const isAdmin = usuario?.role === 'admin';

  return (
    <div>
      {isAdmin && <button>Editar preço</button>}
      <h1>{produto?.nome}</h1>
      <div dangerouslySetInnerHTML={{ __html: produto?.descricao }} />
    </div>
  );
}
