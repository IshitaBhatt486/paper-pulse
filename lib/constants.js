import { Sparkles, Cpu, Zap, Layers } from "lucide-react";

export const TABS = [
  { id: "all",      label: "All Topics" },
  { id: "llm",      label: "Large Language Models" },
  { id: "gpu",      label: "GPU Architecture & VRAM" },
  { id: "hardware", label: "Hardware Accelerators" },
  { id: "systems",  label: "Systems & Fine-Tuning" },
];

export const CATEGORY_META = {
  llm: {
    name: "LLMs",
    icon: Sparkles,
    text: "text-cyan-400",
    chipBg: "bg-cyan-500/10",
    chipBorder: "border-cyan-500/30",
    grad: "from-cyan-500 to-blue-500",
  },
  gpu: {
    name: "GPU Architecture",
    icon: Cpu,
    text: "text-indigo-400",
    chipBg: "bg-indigo-500/10",
    chipBorder: "border-indigo-500/30",
    grad: "from-indigo-500 to-violet-500",
  },
  hardware: {
    name: "Hardware Accelerators",
    icon: Zap,
    text: "text-fuchsia-400",
    chipBg: "bg-fuchsia-500/10",
    chipBorder: "border-fuchsia-500/30",
    grad: "from-fuchsia-500 to-pink-500",
  },
  systems: {
    name: "Systems & PEFT",
    icon: Layers,
    text: "text-emerald-400",
    chipBg: "bg-emerald-500/10",
    chipBorder: "border-emerald-500/30",
    grad: "from-emerald-500 to-teal-500",
  },
};
