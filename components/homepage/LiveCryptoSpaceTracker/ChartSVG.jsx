export function ChartSVG({ points, selectedPoint, onChartClick, priceLabels }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className="w-full h-full cursor-crosshair"
      preserveAspectRatio="none"
      onClick={onChartClick}
    >
      <defs>
        <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#06b6d4" />
          <stop offset="50%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#8b5cf6" />
        </linearGradient>
        <linearGradient id="fillGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.05" />
        </linearGradient>
      </defs>

      {/* Grid lines */}
      {priceLabels.map((label, index) => (
        <line
          key={index}
          x1="0"
          y1={label.y}
          x2="100"
          y2={label.y}
          stroke="#ffffff"
          strokeOpacity="0.1"
          strokeWidth="0.2"
        />
      ))}

      {/* Vertical grid lines */}
      {[0, 25, 50, 75, 100].map((x) => (
        <line
          key={x}
          x1={x}
          y1="0"
          x2={x}
          y2="100"
          stroke="#ffffff"
          strokeOpacity="0.1"
          strokeWidth="0.2"
        />
      ))}

      {/* Fill area under the line */}
      <polygon fill="url(#fillGradient)" points={`0,100 ${points} 100,100`} />

      {/* Price line */}
      <polyline
        fill="none"
        stroke="url(#lineGradient)"
        strokeWidth="0.2"
        points={points}
        className="drop-shadow-sm"
      />

      {/* Selected point indicator */}
      {selectedPoint && (
        <circle
          cx={selectedPoint.x}
          cy={selectedPoint.y}
          r="1.5"
          fill="#ff6b35"
          stroke="#ffffff"
          strokeWidth="0.5"
          className="animate-pulse"
        />
      )}
    </svg>
  );
}
