import { useState } from 'react'

const TrendingCoins = () => {
    const [trending] = useState([
        { rank: 1, symbol: 'PEPE', name: 'Pepe', price: '$0.00000125', change: '+125.5%', isPositive: true, icon: '🐸' },
        { rank: 2, symbol: 'ARB', name: 'Arbitrum', price: '$1.25', change: '+45.2%', isPositive: true, icon: '🔷' },
        { rank: 3, symbol: 'OP', name: 'Optimism', price: '$2.15', change: '+32.8%', isPositive: true, icon: '🔴' },
        { rank: 4, symbol: 'MATIC', name: 'Polygon', price: '$0.85', change: '+28.5%', isPositive: true, icon: '🟣' },
        { rank: 5, symbol: 'LINK', name: 'Chainlink', price: '$14.50', change: '+22.3%', isPositive: true, icon: '🔗' },
        { rank: 6, symbol: 'UNI', name: 'Uniswap', price: '$6.75', change: '+18.7%', isPositive: true, icon: '🦄' },
        { rank: 7, symbol: 'AVAX', name: 'Avalanche', price: '$35.20', change: '+15.2%', isPositive: true, icon: '🔺' },
    ])

    const [watchlist, setWatchlist] = useState([])

    const toggleWatchlist = (symbol) => {
        if (watchlist.includes(symbol)) {
            setWatchlist(watchlist.filter(s => s !== symbol))
        } else {
            setWatchlist([...watchlist, symbol])
        }
    }

    return (
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 sticky top-24 animate-slideUp">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                    <span className="text-2xl">🔥</span>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Trending</h2>
                </div>
                <span className="text-sm text-gray-500 dark:text-gray-400">24h</span>
            </div>

            {/* Trending List */}
            <div className="space-y-3">
                {trending.map((coin) => (
                    <div
                        key={coin.rank}
                        className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200 hover:scale-102 group"
                    >
                        <div className="flex items-center gap-3 flex-1">
                            <span className="text-sm font-bold text-gray-400 w-6">{coin.rank}</span>
                            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center text-lg">
                                {coin.icon}
                            </div>
                            <div className="flex-1">
                                <p className="font-semibold text-gray-900 dark:text-white text-sm">{coin.symbol}</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">{coin.name}</p>
                            </div>
                        </div>
                        <div className="text-right mr-2">
                            <p className="text-sm font-semibold text-gray-900 dark:text-white">{coin.price}</p>
                            <p className="text-xs font-medium text-green-500">{coin.change}</p>
                        </div>
                        <button
                            onClick={() => toggleWatchlist(coin.symbol)}
                            className="text-lg transition-all duration-200 hover:scale-125"
                        >
                            {watchlist.includes(coin.symbol) ? '⭐' : '☆'}
                        </button>
                    </div>
                ))}
            </div>

            {/* View More */}
            <button className="w-full mt-4 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 font-semibold rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-200">
                View All Trending →
            </button>

            {/* Watchlist Count */}
            {watchlist.length > 0 && (
                <div className="mt-4 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl border border-yellow-200 dark:border-yellow-800">
                    <p className="text-sm text-yellow-800 dark:text-yellow-200">
                        ⭐ {watchlist.length} coin{watchlist.length > 1 ? 's' : ''} in watchlist
                    </p>
                </div>
            )}
        </div>
    )
}

export default TrendingCoins
