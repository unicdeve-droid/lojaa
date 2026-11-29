'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

// Barra de busca exibida FORA do header, só no celular (na home e na página do produto).
// No desktop ela fica escondida (o desktop continua com a busca dentro do header).
export default function BuscaMobile() {
  const router = useRouter()
  const [busca, setBusca] = useState('')

  function handleBusca(e: React.FormEvent) {
    e.preventDefault()
    if (busca.trim()) router.push(`/busca?q=${encodeURIComponent(busca.trim())}`)
  }

  return (
    <div className="busca-mobile">
      <form onSubmit={handleBusca} className="search-bar">
        <input
          type="search"
          enterKeyHint="search"
          placeholder="O que você procura?"
          value={busca}
          onChange={e => setBusca(e.target.value)}
        />
      </form>
    </div>
  )
}
