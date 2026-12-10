---
clave: precios-whatsapp-business-api-mexico
slug: whatsapp-business-api-pricing-mexico
titulo: "How much does WhatsApp Business API cost in Mexico? Meta’s 2026 rates"
descripcion: "Meta’s rates for Mexico since October 1, 2026: marketing, utility, service and the 1,000 free messages. With examples of what a business pays each month."
fecha: 2026-12-09
categoria: Costs
lugar: Mexico
imagen:
  src: /placeholders/blog/precios-whatsapp-business-api-mexico.svg
  alt: Calculator and a phone with a WhatsApp chat to estimate the monthly cost of messages
funciones: [mensajes, asistente, panel]
preguntas:
  - p: "Are replies to my customers free?"
    r: "The first 1,000 service replies each month, per number, are free. From reply 1,001, Meta charges the service rate of your customer’s country; for Mexico it’s 0.0085 USD per message."
  - p: "Who pays Meta, me or my provider?"
    r: "It depends on the provider. With Xolo App you pay directly in your WhatsApp Business account with your card, with no markup in between. In the app you see a monthly estimate of what you’ve spent."
  - p: "What happens if I don’t add a card to my WhatsApp Business account?"
    r: "Meta stops delivering the messages it charges for: reminders, updates and, once you’re past the 1,000 free ones, replies too."
  - p: "Why does a reminder cost less than a promotion?"
    r: "Because Meta charges by category. An appointment reminder is utility (0.00978 USD in Mexico); a promotion is marketing (0.04566 USD), almost five times more."
fuentes:
  - titulo: "Meta: Pricing on the WhatsApp Business Platform"
    url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing"
  - titulo: "SleekFlow: per-country rates effective October 1, 2026"
    url: "https://help.sleekflow.io/en_US/pricing"
  - titulo: "Alibaba Cloud: WhatsApp rate adjustments and service message billing"
    url: "https://www.alibabacloud.com/help/en/chatapp/whatsapp-message-rate-adjustments-and-service-conversation-message-billing"
---

If your business uses WhatsApp through a system (an AI assistant, a CRM or a reminder platform), besides what you pay for that system, **Meta charges you for the messages you send**. Since July 2025 the charge is per delivered message, and on October 1, 2026 it changed again: replies are now charged too once you go past a monthly threshold.

Here’s what it costs in Mexico today, explained plainly.

## The four message categories

Meta puts every message in a category, and each one has its own price:

- **Service:** what you reply to a customer who wrote to you in the last 24 hours (you, your team or your assistant). This is the most common one.
- **Utility:** updates about something specific to the customer: a booking confirmation, a reminder, “your order is ready.” They go out with a Meta-approved template.
- **Marketing:** anything that sells or invites people back: promotions, seasonal offers, “we miss you.” Only send it to people who agreed to receive it.
- **Authentication:** verification codes. Almost no small business uses them.

## Rates for Mexico (since October 1, 2026)

| Category | Price per message (USD) |
|---|---|
| Marketing | 0.04566 |
| Utility | 0.00978 |
| Authentication | 0.00978 |
| Service | 0.0085, after 1,000 free a month |

Three rules that change the math:

1. **1,000 free service messages a month per number.** They reset every month and don’t roll over.
2. **Utility templates are now always charged**, even if the customer wrote to you in the last 24 hours. Before October 2026 they were free inside that window.
3. **You’re charged by the recipient’s country.** If you serve tourists from the United States or Canada, their messages are billed at the North America rate, which is lower than Mexico’s.

## How much does a real business pay each month?

Three examples at Mexico’s rates:

**A salon with 300 appointments a month.** Each one gets a confirmation and a reminder: 600 utility messages × 0.00978 = **5.87 USD**. Replies from the assistant and the team (about 900) fit in the 1,000 free ones. Total: about **6 USD a month**.

**A restaurant with 800 reservations a month.** 1,600 utility messages = **15.65 USD**. If it sends 1,800 replies, it pays for 800 service messages × 0.0085 = **6.80 USD**. Total: about **22 USD a month**.

**A clinic that also sends a monthly promotion to 500 patients.** Confirmation and reminder for 400 appointments (800 utility messages): **7.82 USD**; its replies fit in the free 1,000. Promotion: 500 × 0.04566 = **22.83 USD**. Total: about **31 USD a month**. The promotion is the biggest cost.

The lesson: **reminders are cheap and promotions are what costs money**. That’s why it pays to send them only to people who actually want them.

## How to pay less without serving worse

- **Let the customer write first.** When the customer opens the conversation, your replies count toward the free 1,000.
- **Don’t turn reminders into promotions.** If a utility template includes sales language, Meta can reclassify it as marketing and charge more.
- **Use ads that open WhatsApp.** Meta gives a longer free window to conversations that start from a Click to WhatsApp ad.
- **Measure.** Keep an eye on what you’ve spent this month so there are no surprises.

## Who pays Meta

Meta asks for a card on your WhatsApp Business account. Without it, it stops delivering the messages it charges for.

Some providers resell messages with a markup. With Xolo App you pay Meta directly, at Meta’s price, and the Subscription screen shows the month’s estimate. The Xolo App plan ($3,000 MXN a month plus VAT) includes the assistant with 1,500 replies, the calendar and automated messages; Meta’s charges are separate and usually a fraction of that.

If you’re still not sure what the API is or what an assistant does, start with our [guide to AI assistants for WhatsApp in Mexico](/en/blog/ai-whatsapp-assistant-mexico-business-guide/).
