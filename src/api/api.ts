import { geocodeSchema } from "@/schemas/geocode-schema"
import { weatherSchema } from "../schemas/weather-schema"
import { airPollutionSchema } from "@/schemas/air-pollution-schema"

export const API_KEY = import.meta.env.VITE_API_KEY

export async function getWeather({ lat, lon }: {lat:number, lon: number}) {
   const res = await fetch(`https://api.openweathermap.org/data/3.0/onecall?lat=${lat}&lon=${lon}&units=metric&exclude=minutely,alerts&appid=${API_KEY}`)
   if (!res.ok) throw new Error(`Weather request failed (${res.status})`)
   const data = await res.json()

   return weatherSchema.parse(data)
}

export async function getGeocode(location: string) {
   const res = await fetch(`https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(location)}&limit=1&appid=${API_KEY}`)
   if (!res.ok) throw new Error(`Location request failed (${res.status})`)

   const data = await res.json()
   return geocodeSchema.parse(data)
}

export async function getAirPollution({ lat, lon }: {lat:number, lon: number}) {
   const res = await fetch(`https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`)
   if (!res.ok) throw new Error(`Air pollution request failed (${res.status})`)

   const data = await res.json()
   return airPollutionSchema.parse(data)
}
