export const site = {
  url: "https://henrique-personal-landing.vercel.app",
  brand: "Henrique Personal",
  tagline: "Personal Trainer",
  whatsappNumber: "5511943826479",
  whatsappDisplay: "+55 11 94382-6479",
  instagramUrl: "https://www.instagram.com/henriquepersonalgym",
  instagramHandle: "@henriquepersonalgym",
} as const;

export const whatsappMessages = {
  default: "Olá, Henrique! Vim pelo site e quero saber mais sobre a consultoria.",
  online: "Olá, Henrique! Tenho interesse na Consultoria Online. Pode me passar mais informações?",
  presencial:
    "Olá, Henrique! Tenho interesse no acompanhamento Presencial na Zona Norte de SP. Pode me passar mais informações?",
} as const;

export function whatsappLink(message: string = whatsappMessages.default): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
