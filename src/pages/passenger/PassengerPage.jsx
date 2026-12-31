import { useEffect, useState } from 'react'
import { ArrowUpRight, CircleHelp, MapPin } from 'lucide-react'
import PeshawarMap from '../../components/PeshawarMap.jsx'
import { useDemoData } from '../../context/useDemoData.js'
import { getFareEstimate } from '../../services/fareService.js'
import { getPassengerMapData } from '../../services/rideService.js'
import { formatFareRange } from '../../utils/formatFareRange.js'

function PassengerPage() {
  const { revision } = useDemoData()
  const [mapData, setMapData] = useState(null)
  const [mapErrorRevision, setMapErrorRevision] = useState(null)
  const [pickup, setPickup] = useState('')
  const [dropoff, setDropoff] = useState('')
  const [fareEstimate, setFareEstimate] = useState(null)
  const [fareLoading, setFareLoading] = useState(false)
  const [fareError, setFareError] = useState('')

  useEffect(() => {
    let isActive = true

    getPassengerMapData()
      .then((data) => {
        if (isActive) setMapData(data)
      })
      .catch(() => {
        if (isActive) setMapErrorRevision(revision)
      })

    return () => {
      isActive = false
    }
  }, [revision])

  async function handleFarePreview() {
    setFareLoading(true)
    setFareError('')

    try {
      const estimate = await getFareEstimate({ pickup, dropoff })
      setFareEstimate(estimate)
    } catch {
      setFareError('The fare estimate is currently unavailable.')
    } finally {
      setFareLoading(false)
    }
  }

  return (
    <main className="mx-auto grid min-h-[calc(100vh-73px)] w-full max-w-[1600px] lg:grid-cols-[370px_minmax(0,1fr)]">
      <section className="flex flex-col gap-7 border-b border-[#e2e9e5] bg-white px-6 py-8 sm:px-8 lg:border-r lg:border-b-0 lg:px-8 lg:py-10">
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[#bd6849]">Your city, your ride</p>
          <h1 className="max-w-xs text-3xl leading-tight font-bold text-[#183c32] sm:text-4xl">
            Get there with SAFARI.
          </h1>
          <p className="mt-3 max-w-sm text-sm leading-6 text-[#718078]">
            A simpler way to get around Peshawar.
          </p>
        </div>

        <div className="relative space-y-3">
          <div className="absolute top-7 left-[19px] h-12 border-l border-dashed border-[#b9c9c0]" aria-hidden="true" />
          <label className="relative flex items-start gap-3 rounded-xl border border-[#dfe8e2] bg-white p-3.5 focus-within:border-[#6a9581]">
            <span className="mt-1 grid size-3.5 shrink-0 place-items-center rounded-full border-[3px] border-[#4b8069]" aria-hidden="true" />
            <span className="min-w-0 flex-1">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[#839188]">Pickup</span>
              <input
                aria-label="Pickup location"
                className="mt-1 w-full border-0 bg-transparent p-0 text-sm font-semibold text-[#263d33] outline-none placeholder:text-[#a1aca5]"
                placeholder="Enter pickup location"
                value={pickup}
                onChange={(event) => setPickup(event.target.value)}
              />
            </span>
          </label>
          <label className="flex items-start gap-3 rounded-xl border border-[#dfe8e2] bg-white p-3.5 focus-within:border-[#6a9581]">
            <MapPin size={17} className="mt-1 shrink-0 text-[#c66345]" aria-hidden="true" />
            <span className="min-w-0 flex-1">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[#839188]">Drop-off</span>
              <input
                aria-label="Drop-off location"
                className="mt-1 w-full border-0 bg-transparent p-0 text-sm font-semibold text-[#263d33] outline-none placeholder:text-[#a1aca5]"
                placeholder="Where are you going?"
                value={dropoff}
                onChange={(event) => setDropoff(event.target.value)}
              />
            </span>
          </label>
        </div>

        <div className="flex items-center justify-between border-y border-[#e8eeea] py-4 text-sm">
          <span className="font-semibold text-[#52645b]">Payment method</span>
          <span className="rounded-full bg-[#f5f1e6] px-3 py-1 text-xs font-bold text-[#8d6d2d]">Cash</span>
        </div>

        <button
          type="button"
          onClick={handleFarePreview}
          disabled={fareLoading}
          className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#183c32] px-4 text-sm font-bold text-white transition-colors hover:bg-[#245647] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c66345] disabled:cursor-wait disabled:opacity-70"
        >
          {fareLoading ? 'Loading estimate...' : 'Preview demo fare'}
          <ArrowUpRight size={17} aria-hidden="true" />
        </button>

        {fareError && <p className="text-sm text-[#9b4d36]" role="alert">{fareError}</p>}

        {fareEstimate && (
          <div className="rounded-xl border border-[#dfe8e2] bg-[#f6f8f6] p-4" role="status">
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-semibold text-[#52645b]">Sample city fare</span>
              <span className="text-lg font-extrabold text-[#183c32]">{formatFareRange(fareEstimate)}</span>
            </div>
            <p className="mt-1 text-xs text-[#839188]">Demo estimate only; no ride is requested.</p>
          </div>
        )}

        <div className="mt-auto flex items-center gap-2 pt-3 text-xs text-[#87938c]">
          <CircleHelp size={15} aria-hidden="true" />
          Demo interface · no account or booking is created
        </div>
      </section>

      <section className="relative min-h-[480px] bg-[#e8efeb] lg:min-h-0" aria-label="Map of Peshawar">
        {mapErrorRevision === revision ? (
          <p className="p-6 text-sm text-[#9b4d36]" role="alert">Map data is currently unavailable.</p>
        ) : (
          <PeshawarMap mapData={mapData} />
        )}
      </section>
    </main>
  )
}

export default PassengerPage