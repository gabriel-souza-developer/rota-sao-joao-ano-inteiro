// Número oficial com DDI e DDD, informado na configuração do build.
const numero = (import.meta.env.VITE_WHATSAPP_ROTA || '558388583460').replace(/\D/g, '')

export const mensagemWhatsApp =
  'Olá! Gostaria de saber mais sobre a Rota São João o Ano Inteiro.'

export const whatsappRota = /^[1-9]\d{9,14}$/.test(numero)
  ? 'https://wa.me/' + numero + '?text=' + encodeURIComponent(mensagemWhatsApp)
  : undefined
