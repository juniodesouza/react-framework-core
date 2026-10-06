import { importLibrary, setOptions } from '@googlemaps/js-api-loader'
import Environment from '@/config/env'

setOptions({
   key: Environment.VITE_GOOGLE_MAPS_API_KEY,
   v: 'weekly',
   language: 'pt-BR',
})

export function loadPlacesLibrary(): Promise<google.maps.PlacesLibrary> {
   return importLibrary('places')
}

export function loadMapsLibrary(): Promise<google.maps.MapsLibrary> {
   return importLibrary('maps')
}

export function loadMarkerLibrary(): Promise<google.maps.MarkerLibrary> {
   return importLibrary('marker')
}
