// Botão fixo do WhatsApp (canto inferior direito). Fica parado na tela mesmo com scroll.
// O número vem do admin (Configurações → WhatsApp). Sem número salvo, o botão não aparece.
export default function WhatsAppFlutuante({ numero, mensagem }: { numero?: string; mensagem?: string }) {
  let digitos = (numero || '').replace(/\D/g, '')
  if (!digitos) return null
  if (digitos.length === 10 || digitos.length === 11) digitos = '55' + digitos // DDD + número → adiciona o 55 do Brasil

  const texto = mensagem?.trim() ? `?text=${encodeURIComponent(mensagem.trim())}` : ''
  return (
    <a
      href={`https://wa.me/${digitos}${texto}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="whatsapp-flutuante"
    >
      <img src="/whatsapp.png" alt="" width={56} height={56} />
    </a>
  )
}
