import { useState } from 'react'

const Portfolio = () => {
    const [holdings] = useState([
        { symbol: 'BTC', amount: '0.5', value: '$21,625', profit: '+$2,450', isPositive: true },
        { symbol: 'ETH', amount: '5.2', value: '$11,885', profit: '+$890', isPositive: true },
        { symbol: 'SOL', amount: '45', value: '$4,444', profit: '-$125', isPositive: false },
    ])

    const totalValue = '$37,954'
    const totalProfit = '+$3,215'
    const profitPercent = '+9.25%'

    return (
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 animate-slideUp">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">My Portfolio</h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Total Balance</p>
                </div>
                <button className="px-4 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-semibold rounded-full hover:shadow-lg transition-all duration-200 hover:scale-105">
                    + Add Asset
                </button>
            </div>

            {/* Total Value */}
            <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl p-6 mb-6 text-white">
                <p className="text-sm opacity-90 mb-2">Total Portfolio Value</p>
                <p className="text-4xl font-bold mb-2">{totalValue}</p>
                <div className="flex items-center gap-2">
                    <span className="text-lg font-semibold">{totalProfit}</span>
                    <span className="px-2 py-1 bg-white/20 rounded-full text-sm">{profitPercent}</span>
                </div>
            </div>

            {/* Holdings */}
            <div className="space-y-3">
                <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase">Holdings</h3>
                {holdings.map((holding, index) => (
                    <div
                        key={index}
                        className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200 hover:scale-102"
                    >
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center text-white font-bold">
                                {holding.symbol[0]}
                            </div>
                            <div>
                                <p className="font-semibold text-gray-900 dark:text-white">{holding.symbol}</p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">{holding.amount} coins</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="font-semibold text-gray-900 dark:text-white">{holding.value}</p>
                            <p className={`text-sm font-medium ${holding.isPositive ? 'text-green-500' : 'text-red-500'}`}>
                                {holding.profit}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-3 mt-6">
                <button className="py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-xl transition-all duration-200 hover:scale-105">
                    Buy
                </button>
                <button className="py-3 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-xl transition-all duration-200 hover:scale-105">
                    Sell
                </button>
            </div>
        </div>
    )
}

export default Portfolio
