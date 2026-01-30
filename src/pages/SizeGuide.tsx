import React from 'react'

const SizeGuide = () => {
  const sizes = [
    { size: 'S', chest: '36–38', length: '27', sleeve: '8' },
    { size: 'M', chest: '39–41', length: '28', sleeve: '8.5' },
    { size: 'L', chest: '42–44', length: '29', sleeve: '9' },
    { size: 'XL', chest: '45–47', length: '30', sleeve: '9.5' },
    { size: 'XXL', chest: '48–50', length: '31', sleeve: '10' },
  ]

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="max-w-3xl w-full bg-white shadow-lg rounded-xl p-8">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-4">
          Men’s T-Shirt Size Guide
        </h1>
        <p className="text-gray-600 text-center mb-6">
          Not sure which size fits best? Use our Men’s T-Shirt Size Guide to find your perfect fit.
          All measurements are in inches. Please measure your chest, length, and sleeve before ordering,
          and compare them with our chart to ensure the best fit. For a relaxed fit, consider ordering
          one size up if you’re between sizes. Keep in mind that slight variations may occur due to
          the custom printing process.
        </p>

        <div className="overflow-x-auto">
          <table className="min-w-full text-left border-collapse border border-gray-200">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-200 px-4 py-2">Size</th>
                <th className="border border-gray-200 px-4 py-2">Chest (inches)</th>
                <th className="border border-gray-200 px-4 py-2">Length (inches)</th>
                <th className="border border-gray-200 px-4 py-2">Sleeve (inches)</th>
              </tr>
            </thead>
            <tbody>
              {sizes.map((item) => (
                <tr key={item.size} className="hover:bg-gray-50">
                  <td className="border border-gray-200 px-4 py-2 font-medium">{item.size}</td>
                  <td className="border border-gray-200 px-4 py-2">{item.chest}</td>
                  <td className="border border-gray-200 px-4 py-2">{item.length}</td>
                  <td className="border border-gray-200 px-4 py-2">{item.sleeve}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default SizeGuide
