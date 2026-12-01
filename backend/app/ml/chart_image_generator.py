"""
InvestIQ — Chart Image Generator
Renders candlestick chart images from OHLCV data for CNN visual analysis.
Uses mplfinance for professional-grade financial charts.
Falls back to matplotlib if mplfinance is unavailable.
"""
import os
import io
import hashlib
import logging
from datetime import datetime
from typing import Optional, List, Dict

import numpy as np
import pandas as pd

logger = logging.getLogger("investiq.chart_generator")

# Chart output directory
CHART_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), "chart_images")
os.makedirs(CHART_DIR, exist_ok=True)


class ChartImageGenerator:
    """Generates standardized candlestick chart images from OHLCV data."""

    WINDOWS = [15, 30, 60]  # Trading-day windows for chart generation

    def __init__(self, chart_dir: str = CHART_DIR, image_size: tuple = (224, 224)):
        self.chart_dir = chart_dir
        self.image_size = image_size  # CNN input size (ResNet expects 224x224)
        os.makedirs(self.chart_dir, exist_ok=True)

    def generate_chart_image(
        self,
        ticker: str,
        ohlcv_data: List[Dict],
        window: int = 30,
        include_volume: bool = True,
        include_ma: bool = True,
    ) -> Optional[str]:
        """
        Generate a candlestick chart image from OHLCV data.
        Returns the file path to the saved image.
        """
        if not ohlcv_data or len(ohlcv_data) < 5:
            logger.warning(f"Insufficient data for {ticker}: {len(ohlcv_data) if ohlcv_data else 0} points")
            return None

        try:
            # Build DataFrame
            df = self._build_dataframe(ohlcv_data, window)
            if df is None or len(df) < 5:
                return None

            # Generate unique filename
            date_str = df.index[-1].strftime("%Y%m%d") if hasattr(df.index[-1], 'strftime') else str(df.index[-1])
            filename = f"{ticker}_{window}d_{date_str}.png"
            filepath = os.path.join(self.chart_dir, filename)

            # Render chart
            self._render_candlestick(df, filepath, ticker, window, include_volume, include_ma)
            logger.info(f"Chart generated: {filepath}")
            return filepath

        except Exception as e:
            logger.error(f"Chart generation failed for {ticker}: {e}")
            return None

    def generate_all_windows(self, ticker: str, ohlcv_data: List[Dict]) -> Dict[int, Optional[str]]:
        """Generate chart images for all configured windows."""
        results = {}
        for window in self.WINDOWS:
            results[window] = self.generate_chart_image(ticker, ohlcv_data, window)
        return results

    def get_chart_as_tensor(self, ticker: str, ohlcv_data: List[Dict], window: int = 30):
        """
        Generate chart and return as a normalized tensor for CNN input.
        Returns numpy array of shape (3, 224, 224) — channels-first for PyTorch.
        """
        filepath = self.generate_chart_image(ticker, ohlcv_data, window)
        if filepath is None:
            return None

        try:
            from PIL import Image
            img = Image.open(filepath).convert("RGB")
            img = img.resize(self.image_size, Image.LANCZOS)
            arr = np.array(img, dtype=np.float32) / 255.0
            # Normalize with ImageNet mean/std
            mean = np.array([0.485, 0.456, 0.406])
            std = np.array([0.229, 0.224, 0.225])
            arr = (arr - mean) / std
            # Channels-first (H,W,C) → (C,H,W)
            arr = np.transpose(arr, (2, 0, 1))
            return arr
        except Exception as e:
            logger.error(f"Tensor conversion failed: {e}")
            return None

    def _build_dataframe(self, ohlcv_data: List[Dict], window: int) -> Optional[pd.DataFrame]:
        """Convert OHLCV data list into a pandas DataFrame with DatetimeIndex."""
        try:
            df = pd.DataFrame(ohlcv_data)

            # Standardize column names
            col_map = {}
            for col in df.columns:
                cl = col.lower()
                if cl in ("date", "timestamp", "time"):
                    col_map[col] = "Date"
                elif cl == "open":
                    col_map[col] = "Open"
                elif cl == "high":
                    col_map[col] = "High"
                elif cl == "low":
                    col_map[col] = "Low"
                elif cl == "close":
                    col_map[col] = "Close"
                elif cl == "volume":
                    col_map[col] = "Volume"
            df = df.rename(columns=col_map)

            # Ensure required columns
            for req in ["Open", "High", "Low", "Close"]:
                if req not in df.columns:
                    logger.error(f"Missing column: {req}")
                    return None

            # Parse dates and set index
            if "Date" in df.columns:
                df["Date"] = pd.to_datetime(df["Date"], errors="coerce")
                df = df.dropna(subset=["Date"])
                df = df.set_index("Date")
            
            # Sort and take last N days
            df = df.sort_index()
            df = df.tail(window)

            # Ensure numeric
            for col in ["Open", "High", "Low", "Close"]:
                df[col] = pd.to_numeric(df[col], errors="coerce")
            if "Volume" in df.columns:
                df["Volume"] = pd.to_numeric(df["Volume"], errors="coerce").fillna(0)

            df = df.dropna(subset=["Open", "High", "Low", "Close"])
            return df if len(df) >= 5 else None

        except Exception as e:
            logger.error(f"DataFrame build failed: {e}")
            return None

    def _render_candlestick(
        self, df: pd.DataFrame, filepath: str, ticker: str, window: int,
        include_volume: bool, include_ma: bool
    ):
        """Render a clean candlestick chart optimized for CNN input."""
        try:
            import mplfinance as mpf

            # Clean style for CNN — minimal labels, maximize chart area
            mc = mpf.make_marketcolors(
                up="#26a69a", down="#ef5350",
                edge="inherit",
                wick="inherit",
                volume={"up": "#26a69a80", "down": "#ef535080"},
            )
            style = mpf.make_mpf_style(
                marketcolors=mc,
                gridstyle="",
                gridaxis="both",
                facecolor="#111827",
                edgecolor="#111827",
                figcolor="#111827",
            )

            kwargs = {
                "type": "candle",
                "style": style,
                "volume": include_volume and "Volume" in df.columns,
                "figsize": (4, 4),  # Square for CNN
                "tight_layout": True,
                "savefig": {"fname": filepath, "dpi": 72, "bbox_inches": "tight", "pad_inches": 0.05},
                "axisoff": True,  # Remove axes for cleaner CNN input
            }

            if include_ma and len(df) >= 20:
                kwargs["mav"] = (5, 20)

            mpf.plot(df, **kwargs)

        except ImportError:
            # Fallback to plain matplotlib
            self._render_matplotlib_fallback(df, filepath, ticker)

    def _render_matplotlib_fallback(self, df: pd.DataFrame, filepath: str, ticker: str):
        """Matplotlib-based candlestick rendering when mplfinance is unavailable."""
        import matplotlib
        matplotlib.use("Agg")
        import matplotlib.pyplot as plt
        import matplotlib.dates as mdates

        fig, ax = plt.subplots(1, 1, figsize=(4, 4), facecolor="#111827")
        ax.set_facecolor("#111827")

        # Simple OHLC bar chart
        for i in range(len(df)):
            row = df.iloc[i]
            color = "#26a69a" if row["Close"] >= row["Open"] else "#ef5350"
            # Body
            ax.plot([i, i], [row["Open"], row["Close"]], color=color, linewidth=3, solid_capstyle="butt")
            # Wick
            ax.plot([i, i], [row["Low"], row["High"]], color=color, linewidth=0.8)

        ax.set_xlim(-1, len(df))
        ax.axis("off")
        plt.savefig(filepath, dpi=72, bbox_inches="tight", pad_inches=0.05, facecolor="#111827")
        plt.close(fig)
