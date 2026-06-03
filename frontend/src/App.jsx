import { useState } from 'react'

function App() {
  const [income, setIncome] = useState(3500)
  const [maritalStatus, setMaritalStatus] = useState('single')
  const [children, setChildren] = useState(0)

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-blue-600 text-white p-4 shadow-md">
        <div className="container mx-auto">
          <h1 className="text-2xl font-bold">TaxOpti BE</h1>
          <p className="text-sm">Belgian Tax Calculator & Optimizer</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Input Form */}
          <section className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">Your Information</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Gross Monthly Income (€)</label>
                <input 
                  type="number" 
                  value={income} 
                  onChange={(e) => setIncome(e.target.value)}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Marital Status</label>
                <select 
                  value={maritalStatus}
                  onChange={(e) => setMaritalStatus(e.target.value)}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                >
                  <option value="single">Single</option>
                  <option value="married">Married / Legal Cohabitation</option>
                  <option value="divorced">Divorced</option>
                  <option value="widowed">Widowed</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Number of Children</label>
                <input 
                  type="number" 
                  value={children} 
                  onChange={(e) => setChildren(e.target.value)}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                  min="0"
                />
              </div>

              <div className="pt-4">
                <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors font-medium">
                  Calculate Taxes
                </button>
              </div>
            </div>
          </section>

          {/* Results Display */}
          <section className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">Calculation Results</h2>
            
            <div className="space-y-3">
              <div className="flex justify-between border-b pb-2">
                <span className="text-gray-600">Gross Yearly Income:</span>
                <span className="font-medium">€{(income * 13.92).toFixed(2)}</span>
              </div>
              <div className="flex justify-between border-b pb-2 text-red-600">
                <span>Social Security (13.07%):</span>
                <span className="font-medium">- €{(income * 13.92 * 0.1307).toFixed(2)}</span>
              </div>
              <div className="flex justify-between border-b pb-2 text-red-600">
                <span>Estimated Personal Tax:</span>
                <span className="font-medium">- €{(income * 13.92 * 0.25).toFixed(2)}</span>
              </div>
              <div className="flex justify-between pt-4 text-xl font-bold text-green-600">
                <span>Estimated Net Yearly:</span>
                <span>€{(income * 13.92 * 0.6).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg font-semibold text-green-700">
                <span>Estimated Net Monthly:</span>
                <span>€{(income * 0.6).toFixed(2)}</span>
              </div>
            </div>

            <div className="mt-8 p-4 bg-blue-50 rounded-md border border-blue-100">
              <p className="text-sm text-blue-800 italic">
                * These are estimated values based on standard 2024 tax brackets. 
                Individual situations may vary.
              </p>
            </div>
          </section>
        </div>

        {/* Simulator Section */}
        <section className="mt-8 bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">Optimization Simulator</h2>
          <p className="text-gray-600 mb-6">See how these optimizations could reduce your taxes:</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 border rounded-md hover:border-blue-400 transition-colors cursor-pointer">
              <h3 className="font-bold text-blue-700">Pension Saving</h3>
              <p className="text-sm text-gray-600 mt-1">Maximum €1,020 or €1,310 per year.</p>
              <div className="mt-2 text-green-600 font-semibold">Save up to €393 in taxes</div>
            </div>
            
            <div className="p-4 border rounded-md hover:border-blue-400 transition-colors cursor-pointer">
              <h3 className="font-bold text-blue-700">Charitable Gifts</h3>
              <p className="text-sm text-gray-600 mt-1">45% tax reduction for gifts over €40.</p>
              <div className="mt-2 text-green-600 font-semibold">45% tax back</div>
            </div>

            <div className="p-4 border rounded-md hover:border-blue-400 transition-colors cursor-pointer">
              <h3 className="font-bold text-blue-700">Service Vouchers</h3>
              <p className="text-sm text-gray-600 mt-1">Tax reduction for cleaning/ironing help.</p>
              <div className="mt-2 text-green-600 font-semibold">Up to €1.35 per voucher</div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-300 p-6 mt-auto">
        <div className="container mx-auto text-center">
          <p>© 2024 TaxOpti BE - Making Belgian Taxes Simple</p>
        </div>
      </footer>
    </div>
  )
}

export default App
