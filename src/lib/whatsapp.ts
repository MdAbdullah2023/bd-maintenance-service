import { siteConfig } from "./site-config";

/**
 * Generates an encoded WhatsApp contact URL with pre-filled Bengali inquiry message.
 * @param serviceNameBn Optional service title in Bengali to customize the inquiry.
 * @param customProblem Optional problem statement.
 */
export function getWhatsAppUrl(serviceNameBn?: string, customProblem?: string): string {
  let message: string;

  if (serviceNameBn) {
    message = `আসসালামু আলাইকুম। আমি আপনাদের ওয়েবসাইট থেকে "${serviceNameBn}" সার্ভিস সম্পর্কে জানতে পেরেছি। ${
      customProblem ? `আমার সমস্যা: ${customProblem}` : "আমার সমস্যাটি হলো: [এখানে সমস্যার বিবরণ লিখুন]"
    }। অনুগ্রহ করে আনুমানিক খরচ ও সার্ভিসের বিস্তারিত জানাবেন।`;
  } else {
    message = siteConfig.whatsappDefaultMessageBn;
  }

  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodedMessage}`;
}

/**
 * Returns a tel: link for phone dialing.
 */
export function getPhoneTelUrl(): string {
  return `tel:${siteConfig.phoneNumber}`;
}
