import React from 'react'
import { Link } from 'react-router-dom'

// DeliveryInfoPage.tsx
// Single-file React component styled with Tailwind CSS.
// Drop this into any React app (Create React App, Vite, Next.js) that uses Tailwind.

export default function ShippingPolicy
() {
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
            <a className="hover:text-gray-900" href="#delivery">Delivery</a>
            <a className="hover:text-gray-900" href="#tracking">Tracking</a>
            <a className="hover:text-gray-900" href="#support">Support</a>
            <Link to="/shop">
  <button className="px-4 py-2 bg-primary text-white rounded-md shadow-sm hover:opacity-95">
    Shop now
  </button>
</Link>

            {/* <button className="px-4 py-2 bg-primary text-white rounded-md shadow-sm hover:opacity-95">Shop now</button> */}
          </nav>

          <div className="md:hidden">
            <button className="px-3 py-2 border rounded-md text-sm">Menu</button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl mx-auto px-6 py-12 w-full">
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-extrabold">Delivery </h2>
            <p className="text-gray-600 leading-relaxed">
              We aim to deliver your orders as quickly as possible. All orders are processed within <strong>1–2 business days</strong> after confirmation. Once shipped, the standard delivery time is usually <strong>4–7 business days</strong>, depending on your location.
            </p>

            <p className="text-gray-600 leading-relaxed">
              You will receive tracking details once your package is on the way, so you can stay updated until it reaches your doorstep.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#tracking" className="inline-flex items-center justify-center px-5 py-3 rounded-md border border-transparent bg-primary text-white font-medium">Track your order</a>
              <a href="#support" className="inline-flex items-center justify-center px-5 py-3 rounded-md border border-gray-200 text-sm text-gray-700">Contact support</a>
            </div>

            <div className="mt-6 bg-white border rounded-lg p-4 shadow-sm">
              <h3 className="text-sm font-semibold text-gray-700">Need faster delivery?</h3>
              <p className="text-sm text-gray-600 mt-1">We offer express delivery  at checkout in eligible locations. Delivery times may vary based on carrier and address.</p>
            </div>
          </div>

          <aside className="bg-white border rounded-xl p-6 shadow-md">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">🚚</div>
              <div>
                <h4 className="text-lg font-semibold">Delivery at a glance</h4>
                <p className="text-sm text-gray-500">Processing: 1–2 business days • Delivery: 4–7 business days</p>
              </div>
            </div>

            <ul className="space-y-3 mt-4">
              <li className="flex items-start gap-3">
                <div className="pt-1">•</div>
                <div>
                  <p className="text-sm font-medium">Order processed quickly</p>
                  <p className="text-sm text-gray-500">We prioritize fast order handling so shipments leave our warehouse on time.</p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <div className="pt-1">•</div>
                <div>
                  <p className="text-sm font-medium">Trackable Deliveries</p>
                  <p className="text-sm text-gray-500">Tracking details are emailed as soon as your package ships.</p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <div className="pt-1">•</div>
                <div>
                  <p className="text-sm font-medium">Delivery support</p>
                  <p className="text-sm text-gray-500">If anything goes wrong, our support team will help you every step of the way.</p>
                </div>
              </li>
            </ul>

            <div className="mt-6 border-t pt-4 text-sm text-gray-600">
              <strong>Note:</strong> Delivery estimates exclude public holidays and unforeseen carrier delays.
            </div>
          </aside>
        </section>

        <section id="tracking" className="mt-12">
          <div className="bg-white border rounded-lg p-6 shadow-sm">
            <h3 className="text-xl font-semibold">Track your order</h3>
            <p className="text-gray-600 mt-2">Enter your tracking code to get real-time updates.</p>

            <form className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input aria-label="Tracking code" className="col-span-2 rounded-md border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary/40" placeholder="Enter tracking code" />
              <button type="button" className="px-4 py-2 rounded-md bg-primary text-white">Check status</button>
            </form>
          </div>
        </section>

        <section id="support" className="mt-8">
          <div className="bg-gradient-to-r from-gray-50 to-white p-6 rounded-lg border">
            <h3 className="text-lg font-semibold">Questions about delivery?</h3>
            <p className="text-sm text-gray-600 mt-2">Email us at <a href="mailto:flexfuel2377@gmail.com" className="text-primary hover:underline">flexfuel2377@gmail.com</a> or use the chat in the bottom-right corner.</p>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">© {new Date().getFullYear()} Flex Fuel. All rights reserved.</p>
          <div className="flex items-center gap-4 text-sm text-gray-600">
            <a href="#" className="hover:underline">Privacy</a>
            <a href="#" className="hover:underline">Terms</a>
            <a href="#" className="hover:underline">Help</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
