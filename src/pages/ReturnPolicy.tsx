import React from 'react'

// ReturnPolicyPage.tsx
// Single-file React component styled with Tailwind CSS.
// Drop this into any React app (Create React App, Vite, Next.js) that uses Tailwind.

export default function ReturnPolicy() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 flex flex-col">
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-md bg-gradient-to-br from-primary to-emerald-500 flex items-center justify-center text-white font-bold">FF</div>
            <div>
              <h1 className="text-lg font-semibold">Flex Fuel</h1>
              <p className="text-xs text-gray-500">Fast • Reliable • Trackable</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm text-gray-600">
            <a className="hover:text-gray-900" href="#return-policy">Return Policy</a>
            <a className="hover:text-gray-900" href="#support">Support</a>
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-6xl mx-auto px-6 py-12 w-full">
        <section className="bg-white border rounded-xl p-8 shadow-md">
          <h2 className="text-3xl font-extrabold mb-6">Return & Refund Policy</h2>
          <p className="text-gray-600 leading-relaxed mb-4">We want you to love your purchase! If you are not completely satisfied, you can return your order within <strong>7 days</strong> from the date of delivery.</p>

          <h3 className="text-xl font-semibold mt-6 mb-2">Conditions for Return:</h3>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Items must be unused, unworn, unwashed, and in their original condition with all tags and packaging intact.</li>
            <li>Returns will not be accepted if the product shows signs of wear, damage, or alteration.</li>
            <li>Sale or discounted items may not be eligible for return unless they are defective or damaged.</li>
          </ul>

          <h3 className="text-xl font-semibold mt-6 mb-2">How to Return:</h3>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Contact our customer support team within 7 days of receiving your order to initiate a return.</li>
            <li>Pack the product securely in its original packaging.</li>
            <li>Ship the product to the return address provided by our team.</li>
          </ul>

          <h3 className="text-xl font-semibold mt-6 mb-2">Refunds:</h3>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Once we receive and inspect the returned item, we will process your refund within 5–7 business days.</li>
            <li>Refunds will be issued to your original payment method.</li>
            <li>Delivery charges (if any) are non-refundable.</li>
          </ul>
        </section>
      </main>

      <footer className="bg-white border-t mt-auto">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">© {new Date().getFullYear()} Flex Fuel. All rights reserved.</p>
          <div className="flex items-center gap-4 text-sm text-gray-600">
            <a href="#" className="hover:underline">Privacy</a>
            <a href="#" className="hover:underline">Terms</a>
            <a href="#support" className="hover:underline">Help</a>
          </div>
        </div>
      </footer>
    </div>
  )
}