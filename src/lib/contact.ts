// The business name. Change it here and it updates the header, footer and page title.
export const BRAND_NAME = "Krisna Bali Tour & Transport"
export const BRAND_INITIAL = "K"

// Every booking and payment goes through these two channels.
export const WHATSAPP_NUMBER = "62881037512641"
export const WHATSAPP_DISPLAY = "+62 881 0375 12641"
export const WECHAT_ID = "wxid_tz213yzqzud422"
export const EMAIL = "donitamba094@gmail.com"

/** A WhatsApp chat link with the message already typed in. */
export function waLink(text: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
}

export const GENERAL_MESSAGE = "Hi! I'd like to book a driver in Bali."
