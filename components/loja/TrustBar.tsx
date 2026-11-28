// Barra de confiança do novo visual (marketplace). Aparece na home e na
// página de produto, logo abaixo do topo. Para editar os textos, altere ITENS.
const ITENS = [
  {
    titulo: 'Frete para todo o Brasil',
    sub: 'Receba em casa',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M1 3h13v10H1zM14 6h4l3 3v4h-7z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/>
        <circle cx="6" cy="16" r="2" stroke="currentColor" strokeWidth="1.7"/>
        <circle cx="17" cy="16" r="2" stroke="currentColor" strokeWidth="1.7"/>
      </svg>
    ),
  },
  {
    titulo: 'Até 12x sem juros',
    sub: 'No cartão',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <rect x="2" y="5" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="1.7"/>
        <path d="M2 9h20" stroke="currentColor" strokeWidth="1.7"/>
      </svg>
    ),
  },
  {
    titulo: 'PIX com desconto',
    sub: 'Aprovação na hora',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M12 2l3 3-3 3-3-3zM2 12l3-3 3 3-3 3zM22 12l-3-3-3 3 3 3zM12 22l3-3-3-3-3 3z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    titulo: 'Compra 100% segura',
    sub: 'Dados protegidos',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M12 2l8 3v6c0 5-3.5 8-8 11-4.5-3-8-6-8-11V5z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/>
        <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/>
      </svg>
    ),
  },
]

export default function TrustBar() {
  return (
    <div className="trustbar">
      <div className="trustbar-in">
        {ITENS.map((it, i) => (
          <div className="it" key={i}>
            <span className="ic">{it.icon}</span>
            <span><b>{it.titulo}</b>{it.sub}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
