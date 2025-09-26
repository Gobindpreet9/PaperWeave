import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const gradients = {
  brand: "bg-[radial-gradient(circle_at_top,_rgba(174,48,90,0.35),_rgba(8,8,12,0.95))]",
  accent: "bg-[radial-gradient(circle_at_bottom,_rgba(255,142,142,0.2),_rgba(8,8,12,0.9))]",
}
