import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Minus, Plus, RotateCcw } from "lucide-react";

export default function ClickCounter() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-8 bg-[#0f172a] text-white">
      <div className="w-full max-w-md space-y-8">
        <div className="flex flex-col items-center gap-2">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-300 sm:text-3xl">
            ClickPulse
          </h1>
          <p className="text-sm text-slate-500">
            A simple click counter
          </p>
        </div>

        <div className="flex flex-col items-center gap-4">
          <div className="text-9xl font-mono font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400">
            {count}
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setCount((c) => c - 1)}
              className="bg-slate-800/50 hover:bg-slate-800 border-slate-600 text-slate-300 hover:text-white"
            >
              <Minus className="size-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setCount(0)}
              className="bg-slate-800/50 hover:bg-slate-700 text-slate-400 hover:text-white"
            >
              <RotateCcw className="size-5" />
            </Button>
            <Button
              onClick={() => setCount((c) => c + 1)}
              className="bg-purple-600 hover:bg-purple-500 active:scale-95 transition-transform text-white shadow-lg shadow-purple-600/25"
            >
              <Plus className="size-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
