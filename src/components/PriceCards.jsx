import { useState } from 'react'

const PriceCards = () => {
    const [coins] = useState([
        {
            id: 1,
            symbol: 'BTC',
            name: 'Bitcoin',
            price: '$43,250.00',
            change: '+5.24%',
            change24h: '+$2,150',
            isPositive: true,
            icon: '₿',
            gradient: 'from-yellow-400 to-orange-500',
            marketCap: '$845B',
            volume: '$28.5B',
        },
        {
            id: 2,
            symbol: 'ETH',
            name: 'Ethereum',
            price: '$2,285.50',
            change: '+3.82%',
            change24h: '+$84.20',
            isPositive: true,
            icon: 'Ξ',
            gradient: 'from-purple-400 to-blue-500',
            marketCap: '$275B',
            volume: '$15.2B',
        },
        {
            id: 3,
            symbol: 'BNB',
            name: 'Binance Coin',
            price: '$312.45',
            change: '-1.25%',
            change24h: '-$3.95',
            isPositive: false,
            icon: 'B',
            gradient: 'from-yellow-300 to-yellow-600',
            marketCap: '$48B',
            volume: '$1.8B',
        },
        {
            id: 4,
            symbol: 'SOL',
            name: 'Solana',
            price: '$98.75',
            change: '+8.45%',
            change24h: '+$7.70',
            isPositive: true,
            icon: 'S',
            gradient: 'from-purple-500 to-pink-500',
            marketCap: '$42B',
            volume: '$2.5B',
        },
    ])

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Top Cryptocurrencies</h2>
                <button className="text-sm text-yellow-500 hover:text-yellow-600 font-medium transition-colors">
                    View All →
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 stagger-children">
                {coins.map((coin) => (
                    <div
                        key={coin.id}
                        className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 border border-gray-200 dark:border-gray-700 group"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${coin.gradient} flex items-center justify-center text-white text-2xl font-bold animate-gradient`}>
                                    {coin.icon}
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 dark:text-white">{coin.symbol}</h3>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">{coin.name}</p>
                                </div>
                            </div>
                            <button className="text-gray-400 hover:text-yellow-500 transition-colors text-2xl">
                                ⭐
                            </button>
                        </div>

                        {/* Price */}
                        <div className="mb-4">
                            <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{coin.price}</p>
                            <div className="flex items-center gap-2">
                                <span className={`text-sm font-semibold px-2 py-1 rounded-full ${coin.isPositive
                                        ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400'
                                        : 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
                                    }`}>
                                    {coin.isPositive ? '↗' : '↘'} {coin.change}
                                </span>
                                <span className="text-sm text-gray-500 dark:text-gray-400">{coin.change24h}</span>
                            </div>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                            <div>
                                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Market Cap</p>
                                <p className="text-sm font-semibold text-gray-900 dark:text-white">{coin.marketCap}</p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Volume (24h)</p>
                                <p className="text-sm font-semibold text-gray-900 dark:text-white">{coin.volume}</p>
                            </div>
                        </div>

                        {/* Chart Placeholder */}
                        <div className="mt-4 h-16 bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 rounded-lg flex items-end justify-around p-2 overflow-hidden">
                            {[...Array(12)].map((_, i) => (
                                <div
                                    key={i}
                                    className={`w-1 bg-gradient-to-t ${coin.gradient} rounded-full transition-all duration-300 group-hover:scale-110`}
                                    style={{ height: `${Math.random() * 100}%` }}
                                ></div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default PriceCards
