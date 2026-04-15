import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type { ClassValue } from 'vue'

export const cn = (...inputs: ClassValue[]) => {
  return twMerge(clsx(inputs))
}

interface TParamsGetAssetURl {
  name: string
  folder?: 'images' | 'icons'
}
export const getAssetURL = (params: TParamsGetAssetURl) => {
  const { name, folder = 'images' } = params
  return new URL(`../../assets/${folder}/${name}`, import.meta.url)?.href
}