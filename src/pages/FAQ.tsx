import React, { useState } from 'react'

const faqs = [
  {
    question: "How do I place a custom T-shirt order?",
    answer: "Select your preferred T-shirt style, color, and size, then upload your custom design or provide the text you want printed. Review your order carefully and proceed to checkout. Alternatively, you can contact us via WhatsApp using the number provided on our website for assistance."
  },
  {
    question: "What file formats are accepted for custom designs?",
    answer: "We accept high-resolution PNG and JPEG files. For optimal print quality, please ensure your design has a resolution of 300 DPI."
  },
  {
    question: "How long will it take to receive my order?",
    answer: "Orders are typically processed within 1–2 business days. Delivery usually takes 4–7 business days, depending on your location."
  },
  {
    question: "Can I request changes after placing an order?",
    answer: "Once an order is confirmed and printing has begun, changes cannot be made. Please review your design and order details carefully before submission."
  },
  {
    question: "Do you offer bulk or corporate orders?",
    answer: "Yes! We provide special pricing and discounts for bulk orders. Please contact us directly with your requirements to discuss options."
  },
  {
    question: "What if the T-shirt size doesn’t fit?",
    answer: "Please consult our Size Guide before placing your order. If the size is incorrect, items can be returned within 7 days in their original condition (unused, unworn, and with tags intact)."
  },
  {
    question: "Can I get a refund if I’m not satisfied?",
    answer: "Returns are accepted for defective or incorrect items. Refunds will be processed to the original payment method once the returned item is received and inspected."
  },
  {
    question: "Are there any restrictions on designs?",
    answer: "We do not print offensive, illegal, or copyrighted content without proper permission."
  },
  {
    question: "What type of T-shirts do you use for printing?",
    answer: "Our T-shirts are made from high-quality, soft cotton or cotton-blend fabrics, ensuring comfort and durability."
  },
  {
    question: "How should I wash my custom T-shirt?",
    answer: "To maintain the quality of the print, turn the T-shirt inside out and wash in cold water. Avoid bleach and high heat when drying."
  },
]

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="max-w-3xl w-full bg-white shadow-lg rounded-xl p-8">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">Frequently Asked Questions (FAQ)</h1>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-gray-200 rounded-lg">
              <button
                className="w-full px-4 py-3 text-left flex justify-between items-center font-medium text-gray-800 hover:bg-gray-100 transition"
                onClick={() => toggleFAQ(index)}
              >
                {faq.question}
                <span className="ml-2 text-gray-500">{openIndex === index ? '−' : '+'}</span>
              </button>
              {openIndex === index && (
                <div className="px-4 py-3 text-gray-600 border-t border-gray-200">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default FAQ
