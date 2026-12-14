// Legal pages: privacy, booking terms, and cancellation & refunds.
// Each section has a heading plus optional paragraphs (p) and a bullet list (list).
// Review the figures (deposit, balance due date, cancellation charges, refund timing)
// against how the business actually operates before relying on them.
import { brand } from './brand'

export const policiesUpdated = '14 December 2026'

const contactSection = (topic) => ({
  h: 'Contact us',
  p: [
    `If you have questions about ${topic}, contact ${brand.name}:`,
    `Phone / WhatsApp: ${brand.phone} · Email: ${brand.email} · Office hours: ${brand.hours}`,
  ],
})

export const policies = {
  'privacy-policy': {
    eyebrow: 'Legal',
    title: 'Privacy Policy',
    intro: `${brand.name} respects your privacy. This policy explains what personal information we collect when you visit our website or book with us, how we use it, and the choices you have.`,
    sections: [
      {
        h: 'Information we collect',
        p: ['We only collect what we need to plan and book your travel:'],
        list: [
          'Contact details: your name, phone number and email address.',
          'Trip details: destinations, dates, number of travellers, budget and special requests.',
          'Booking details: passport names and numbers, dates of birth, dietary or medical needs and emergency contacts, when a booking requires them.',
          'Payment records: the amount, date and method of each payment. We do not store full card numbers.',
        ],
      },
      {
        h: 'How we collect it',
        p: [
          'Our quote and contact forms do not send your details to a server. They open WhatsApp or your own email app with your message filled in, and you choose whether to send it. We also receive information when you call, message or email us directly.',
          'Our website does not use advertising or analytics cookies, and we do not track you across other websites.',
        ],
      },
      {
        h: 'How we use your information',
        list: [
          'To reply to your enquiry and prepare quotes and itineraries.',
          'To make and manage bookings with airlines, hotels, lodges, transport companies and other suppliers.',
          'To send booking confirmations, travel documents, reminders and important updates about your trip.',
          'To process payments and refunds and to keep accounting records required by law.',
          'To send you offers and travel news, only if you have agreed to receive them. You can opt out at any time.',
        ],
      },
      {
        h: 'Sharing your information',
        p: [
          'We share your details only with the suppliers needed to deliver your trip, such as airlines, hotels, safari camps, transfer and visa providers, and with payment providers to process payments. Some of these suppliers are outside Kenya, in the countries you are visiting.',
          'We may also disclose information where the law requires it. We never sell your personal information.',
        ],
      },
      {
        h: 'Keeping your information safe',
        p: ['We limit access to your information to staff who need it to handle your booking, and we take reasonable steps to protect it. We keep booking records only as long as needed for your trip, for handling any later queries, and for meeting legal and tax obligations.'],
      },
      {
        h: 'Your rights',
        p: ['Under the Kenya Data Protection Act, 2019, you can ask us to:'],
        list: [
          'Give you a copy of the personal information we hold about you.',
          'Correct information that is wrong or incomplete.',
          'Delete your information, where we are not required to keep it.',
          'Stop sending you marketing messages.',
        ],
      },
      {
        h: 'Children',
        p: ['We collect information about children only from a parent or guardian, and only when it is needed for a family booking.'],
      },
      {
        h: 'Changes to this policy',
        p: ['We may update this policy from time to time. The latest version will always be on this page, with the date it was last updated.'],
      },
      contactSection('this policy or your personal information'),
    ],
  },

  terms: {
    eyebrow: 'Legal',
    title: 'Terms & Conditions',
    intro: `These terms apply to all bookings made with ${brand.name}. Please read them before you book. By confirming a booking, you agree to them.`,
    sections: [
      {
        h: 'Our role',
        p: ['We plan and arrange travel services provided by independent suppliers, including airlines, hotels, lodges, camps, transport operators and guides. Each supplier\'s own terms also apply to the services it provides.'],
      },
      {
        h: 'Quotes and prices',
        p: ['Quotes are valid for the period stated on them and depend on availability. Prices can change before your booking is confirmed because of supplier rate changes, exchange rates, fuel surcharges, park fees or government taxes. Once your booking is confirmed and paid in full, we will not raise the price, except for new government taxes or fees introduced after confirmation.'],
      },
      {
        h: 'Booking and payment',
        list: [
          'A booking is confirmed once we receive your deposit and send you a written confirmation.',
          'A deposit of 30% of the total cost is required to confirm most bookings. Flights and some special offers must be paid in full at the time of booking.',
          'The balance is due 30 days before departure. For bookings made within 30 days of departure, full payment is due at the time of booking.',
          'If the balance is not paid on time, we may treat the booking as cancelled by you, and the cancellation charges in our Cancellation & Refund Policy will apply.',
        ],
      },
      {
        h: 'Cancellations and refunds',
        p: ['Cancellation charges, refunds and changes are covered in our Cancellation & Refund Policy, which forms part of these terms.'],
      },
      {
        h: 'Passports, visas and health',
        p: ['You are responsible for having a valid passport (usually with at least six months\' validity), the right visas and permits, and any vaccinations or health certificates required for your trip. We can advise and help with visa applications, but we are not responsible if you are refused boarding or entry because of missing or incorrect documents.'],
      },
      {
        h: 'Travel insurance',
        p: ['We strongly recommend travel insurance that covers cancellation, medical treatment, evacuation and lost luggage from the day you book. Some destinations and activities, including gorilla trekking, may require proof of insurance.'],
      },
      {
        h: 'Changes to your trip',
        p: [
          'Changes by you: please send change requests in writing. We will try to help, but changes depend on availability and may involve supplier charges and higher prices.',
          'Changes by us or our suppliers: weather, road or park conditions, flight schedules or safety concerns sometimes mean an itinerary has to change. When this happens, we will offer a comparable alternative wherever possible.',
        ],
      },
      {
        h: 'Events beyond our control',
        p: ['We are not liable for delays, changes or cancellations caused by events outside our reasonable control, such as natural disasters, extreme weather, epidemics, war, civil unrest, strikes or government action. We will do our best to help you make other arrangements.'],
      },
      {
        h: 'Your conduct',
        p: ['Please follow the instructions of guides and rangers, respect wildlife, local communities and the laws of the countries you visit. A supplier may refuse service to anyone whose behaviour puts others at risk, and no refund will be due.'],
      },
      {
        h: 'Our liability',
        p: ['We take care in choosing our suppliers, but we are not responsible for their acts or omissions. To the extent the law allows, our liability for any claim is limited to the amount you paid us for the service concerned.'],
      },
      {
        h: 'Complaints',
        p: ['If something is not right during your trip, please tell your guide, the supplier and us straight away so we can try to fix it. If the issue is still not resolved, send your complaint in writing within 28 days of your return.'],
      },
      {
        h: 'Governing law',
        p: ['These terms are governed by the laws of Kenya, and any dispute will be handled by the courts of Kenya.'],
      },
      contactSection('these terms or your booking'),
    ],
  },

  'refund-policy': {
    eyebrow: 'Legal',
    title: 'Cancellation & Refund Policy',
    intro: 'Plans change, and we try to keep things fair. This policy explains what happens if you cancel or change a booking, if we have to cancel, and how refunds are paid.',
    sections: [
      {
        h: 'How to cancel',
        p: [`Send your cancellation by email to ${brand.email} from the address used for your booking. Cancellations take effect on the date we receive them, and we will confirm by email. A phone call or WhatsApp message alone is not enough to cancel.`],
      },
      {
        h: 'Cancellation charges for tours, safaris and holidays',
        p: ['If you cancel, the following charges apply, based on how many days before departure we receive your cancellation:'],
        list: [
          '60 days or more: you lose the deposit.',
          '30 to 59 days: 50% of the total cost.',
          '15 to 29 days: 75% of the total cost.',
          '14 days or fewer, or if you do not show up: 100% of the total cost.',
        ],
      },
      {
        h: 'Flights, hotels and special offers',
        p: [
          'Flight tickets follow the airline\'s fare rules. Many fares are non-refundable, and changes may involve airline fees and fare differences.',
          'Hotel-only bookings, peak-season stays (such as Christmas and New Year), and offers marked as non-refundable follow the cancellation terms given at the time of booking. These may be stricter than the charges above.',
          'Park fees, gorilla and chimpanzee permits, and visa fees are usually non-refundable once purchased.',
        ],
      },
      {
        h: 'Changing your booking',
        p: ['A change of travel dates, accommodation or names is treated as a change rather than a cancellation if the supplier can accommodate it. Any supplier charges and price differences will be passed on to you. Reducing the number of travellers counts as a cancellation for those travellers.'],
      },
      {
        h: 'If we cancel',
        p: ['If we have to cancel your trip for any reason other than an event beyond our control, we will offer a comparable alternative or a full refund of everything you have paid us.'],
      },
      {
        h: 'Events beyond our control',
        p: ['If a trip cannot go ahead because of an event beyond our control, such as natural disasters, epidemics, travel bans or civil unrest, we will offer a travel credit or a new date. If you prefer a refund, we will refund all money we are able to recover from suppliers, less any non-recoverable costs. Travel insurance is the best protection in these situations.'],
      },
      {
        h: 'Unused services',
        p: ['We cannot refund services you choose not to use once your trip has started, such as meals, game drives, excursions or nights cut short.'],
      },
      {
        h: 'How refunds are paid',
        list: [
          'Refunds are paid using the original payment method, or by M-Pesa or bank transfer to an account in the name of the person who paid.',
          'We aim to process refunds within 14 working days of confirming the amount. Where money is held by a supplier, such as an airline, we will refund it within 14 working days of receiving it from them.',
          'Bank, card or transfer charges and currency conversion differences are not refundable.',
        ],
      },
      contactSection('cancelling, changing or getting a refund for a booking'),
    ],
  },
}
