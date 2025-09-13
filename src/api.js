import {progressAssets} from "@/data";

export function fetchAssets() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(progressAssets)
    }, 1000)
  })
}