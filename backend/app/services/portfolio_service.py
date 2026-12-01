from app.schemas.portfolio import PortfolioResponse, HoldingResponse, WatchlistResponse

class PortfolioService:
    @staticmethod
    def get_portfolio():
        return PortfolioResponse(
            id=1,
            name="Main Portfolio",
            total_value=15000.0,
            holdings=[
                HoldingResponse(ticker="AAPL", shares=10, average_price=140.0, current_price=150.0, total_value=1500.0, profit_loss=100.0)
            ]
        )
        
    @staticmethod
    def add_holding(ticker: str, shares: float, price: float):
        pass
        
    @staticmethod
    def get_watchlist():
        return [
            WatchlistResponse(id=1, ticker="MSFT", name="Microsoft", current_price=250.0)
        ]
        
    @staticmethod
    def add_to_watchlist(ticker: str):
        pass
        
    @staticmethod
    def remove_from_watchlist(ticker: str):
        pass
