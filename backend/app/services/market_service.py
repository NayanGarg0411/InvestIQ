class MarketService:
    @staticmethod
    def get_indices():
        return [
            {"name": "S&P 500", "value": 4500.0, "change": 10.0, "change_percent": 0.22},
            {"name": "NASDAQ", "value": 14000.0, "change": 50.0, "change_percent": 0.35}
        ]
        
    @staticmethod
    def get_trending():
        return ["AAPL", "NVDA", "TSLA"]
