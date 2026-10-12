import { Bot, Brain, Cpu } from "lucide-react";

export const TABS = [
  { id: "all",      label: "All Topics" },
  { id: "robotics", label: "Robotics" },
  { id: "ai",       label: "AI — ML, DL & LLMs" },
  { id: "hardware", label: "Hardware — GPUs, Accelerators & Chips" },
];

export const CATEGORY_META = {
  robotics: {
    name: "Robotics",
    icon: Bot,
    text: "text-cyan-400",
    chipBg: "bg-cyan-500/10",
    chipBorder: "border-cyan-500/30",
    grad: "from-cyan-500 to-blue-500",
  },
  ai: {
    name: "AI (ML, DL, LLMs)",
    icon: Brain,
    text: "text-indigo-400",
    chipBg: "bg-indigo-500/10",
    chipBorder: "border-indigo-500/30",
    grad: "from-indigo-500 to-violet-500",
  },
  hardware: {
    name: "Hardware (GPUs, Accelerators, Chips)",
    icon: Cpu,
    text: "text-fuchsia-400",
    chipBg: "bg-fuchsia-500/10",
    chipBorder: "border-fuchsia-500/30",
    grad: "from-fuchsia-500 to-pink-500",
  },
};
