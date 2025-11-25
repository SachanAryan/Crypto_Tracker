const MarketStats = () => {
    const stats = [
        { label: 'Market Cap', value: '$2.1T', change: '+2.5%', isPositive: true },
        { label: '24h Volume', value: '$89.2B', change: '+5.3%', isPositive: true },
        { label: 'BTC Dominance', value: '48.2%', change: '-0.8%', isPositive: false },
        { label: 'Active Coins', value: '12,453', change: '+12', isPositive: true },
    ]

    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 stagger-children">
            {stats.map((stat, index) => (
                <div
                    key={index}
                    className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-gray-200 dark:border-gray-700"
                >
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{stat.value}</p>
                    <p className={`text-sm font-semibold ${stat.isPositive ? 'text-green-500' : 'text-red-500'}`}>
                        {stat.isPositive ? '↗' : '↘'} {stat.change}
                    </p>
                </div>
            ))}
        </div>
    )
}

export default MarketStats
