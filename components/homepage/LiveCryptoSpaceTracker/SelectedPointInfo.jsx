import { Target } from "lucide-react";
import { formatFullDateTime } from "./chartUtils";

export function SelectedPointInfo({ point, selectedTimeframe }) {
  if (!point) return null;

  return (
    <div className="bg-gradient-to-r from-blue-900/60 to-purple-900/60 rounded-xl p-4 mb-4 border border-blue-400/30">
      <div className="flex items-center gap-2 mb-2">
        <Target className="w-4 h-4 text-orange-400" />
        <span className="text-orange-400 font-semibold">Selected Point</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
        <div className="bg-black/30 rounded-lg p-3">
          <div className="text-gray-300 mb-1">Date & Time</div>
          <div className="text-white font-mono">
            {formatFullDateTime(point.date, selectedTimeframe)}
          </div>
        </div>
        <div className="bg-black/30 rounded-lg p-3">
          <div className="text-gray-300 mb-1">Actual Price</div>
          <div className="text-green-400 font-mono font-bold">
            ${point.actualPrice.toFixed(8)}
          </div>
        </div>
        <div className="bg-black/30 rounded-lg p-3">
          <div className="text-gray-300 mb-1">Chart Position</div>
          <div className="text-cyan-400 font-mono">
            X: {point.x.toFixed(1)}%, Y: {point.y.toFixed(1)}%
          </div>
        </div>
      </div>
    </div>
  );
}
