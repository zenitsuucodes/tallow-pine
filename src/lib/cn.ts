import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export const cn = (...a: ClassValue[]) => twMerge(clsx(a))

export const money = (n: number, d = 2) =>
  n.toLocaleString('en-CA', { minimumFractionDigits: d, maximumFractionDigits: d })
