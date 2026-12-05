// Número oficial com DDI e DDD, informado na configuração do build.
const numero = (import.meta.env.VITE_WHATSAPP_ROTA || '558399219453').replace(/\D/g, '')

export const mensagemWhatsApp =
  'Olá! Vi o roteiro da Rota São João o Ano Inteiro. Gostaria de saber como participar da visita por Campina Grande, Riachão do Bacamarte e Pocinhos.'

export const whatsappRota = /^[1-9]\d{9,14}$/.test(numero)
  ? 'https://wa.me/' + numero + '?text=' + encodeURIComponent(mensagemWhatsApp)
  : undefined
