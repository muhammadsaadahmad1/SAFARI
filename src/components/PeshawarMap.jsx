import { CircleMarker, MapContainer, Polyline, Popup, TileLayer } from 'react-leaflet'

function PeshawarMap({ mapData }) {
  if (!mapData) {
    return <div className="grid h-full min-h-[480px] place-items-center text-sm text-[#718078]">Loading map...</div>
  }

  return (
    <div className="absolute inset-0 min-h-[480px] lg:min-h-0">
      <MapContainer
        center={mapData.center}
        zoom={mapData.zoom}
        scrollWheelZoom={false}
        className="h-full min-h-[480px] w-full lg:min-h-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Polyline positions={mapData.route} pathOptions={{ color: '#315d4c', weight: 4, opacity: 0.75, dashArray: '8 9' }} />
        {mapData.places.map((place) => (
          <CircleMarker
            key={place.name}
            center={place.position}
            radius={8}
            pathOptions={{ color: '#fff', weight: 3, fillColor: place.color, fillOpacity: 1 }}
          >
            <Popup>{place.name} · sample map point</Popup>
          </CircleMarker>
        ))}
      </MapContainer>
      <div className="pointer-events-none absolute top-4 left-4 z-[1000] rounded-xl border border-white/80 bg-white/95 px-4 py-3 shadow-md shadow-[#183c32]/10">
        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#87938c]">Map preview</p>
        <p className="mt-0.5 text-sm font-bold text-[#183c32]">Peshawar</p>
      </div>
      <div className="pointer-events-none absolute right-4 bottom-8 z-[1000] rounded-lg bg-white/95 px-3 py-2 text-[11px] font-medium text-[#52645b] shadow-md shadow-[#183c32]/10">
        Illustrative route · not live tracking
      </div>
    </div>
  )
}

export default PeshawarMap