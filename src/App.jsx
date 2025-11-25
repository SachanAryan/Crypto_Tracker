import { useState } from 'react'
import Header from './components/Header'
import PriceCards from './components/PriceCards'
import Portfolio from './components/Portfolio'
import TrendingCoins from './components/TrendingCoins'
import MarketStats from './components/MarketStats'

function App() {
  const [darkMode, setDarkMode] = useState(true)

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-black transition-colors duration-300">
        <Header darkMode={darkMode} setDarkMode={setDarkMode} />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
          {/* Market Stats */}
          <MarketStats />

          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Price Cards & Portfolio */}
            <div className="lg:col-span-2 space-y-6">
              <PriceCards />
              <Portfolio />
            </div>

            {/* Right Column - Trending */}
            <div className="lg:col-span-1">
              <TrendingCoins />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default App
