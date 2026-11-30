import { MapContainer, Marker, TileLayer, useMap } from "react-leaflet"
import 'leaflet/dist/leaflet.css'
import type { Coords } from "../types"
import { API_KEY } from "@/api/api"
import { useEffect } from "react"
import { MapStyle, MaptilerLayer } from "@maptiler/leaflet-maptilersdk";
import { useTheme } from "./ThemeProvider"
import { Icon } from "leaflet"
import markerIconUrl from "leaflet/dist/images/marker-icon.png"
import markerRetinaIconUrl from "leaflet/dist/images/marker-icon-2x.png"
import markerShadowUrl from "leaflet/dist/images/marker-shadow.png"

type Props = {
   coords: Coords
   onMapClick: (lat: number, lon: number) => void
   mapType: string
}

const MAP_TILE_API_KEY = import.meta.env.VITE_MAP_TILER_API_KEY
const markerIcon = new Icon({
   iconUrl: markerIconUrl,
   iconRetinaUrl: markerRetinaIconUrl,
   shadowUrl: markerShadowUrl,
   iconSize: [25, 41],
   iconAnchor: [12, 41],
   popupAnchor: [1, -34],
   shadowSize: [41, 41]
})

const Map = ({ coords, onMapClick, mapType }: Props) => {
   const { lat, lon } = coords
   return (
      <MapContainer
         center={[lat, lon]}
         zoom={4}
         scrollWheelZoom={false}
         style={{ width: '100%', height: '100%' }}
      >

         <MapClick onMapClick={onMapClick} coords={coords} />
         <MapTileLayer/>
         <MapResize />
         {mapType && <TileLayer
            url={`https://tile.openweathermap.org/map/${mapType}/{z}/{x}/{y}.png?appid=${API_KEY}`}
         />}
         <Marker position={[lat, lon]} icon={markerIcon} />
      </MapContainer>
   )
}

function MapClick({ onMapClick, coords }: {
   onMapClick: (lat: number, lon: number) => void
   coords: Coords
}) {
   const map = useMap()
   map.panTo([coords.lat, coords.lon])

   map.on('click', (e) => {
      const { lat, lng } = e.latlng
      onMapClick(lat, lng)
   })

   return null
}

function MapTileLayer(){

   const map = useMap()
   const { theme } = useTheme()

   useEffect(() => {
      const tileLayer = new MaptilerLayer({
         style: theme === 'light' ? MapStyle.DATAVIZ.LIGHT : 'basic-dark',
         apiKey: MAP_TILE_API_KEY
      })
      tileLayer.addTo(map)

      return () => {map.removeLayer(tileLayer)}
   }, [map, theme])

   return null
}

// Leaflet only listens to window resizes; this keeps tiles correct when the
// container itself changes size (e.g. the side panel pushing the layout).
function MapResize() {
   const map = useMap()

   useEffect(() => {
      const observer = new ResizeObserver(() => map.invalidateSize())
      observer.observe(map.getContainer())
      return () => observer.disconnect()
   }, [map])

   return null
}

export default Map
