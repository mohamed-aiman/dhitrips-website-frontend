<template>
  <div :id="mapId" class="h-full w-full rounded-lg" :style="{ minHeight: height }"></div>
</template>

<script setup lang="ts">
import type { Map, Marker } from 'leaflet'
import type { MapMarker } from '~/types'

interface Props {
  markers: MapMarker[]
  center?: { lat: number; lng: number }
  zoom?: number
  height?: string
}

const props = withDefaults(defineProps<Props>(), {
  zoom: 13,
  height: '400px',
})

const mapId = `map-${Math.random().toString(36).substring(7)}`
let map: Map | null = null
const markerInstances: Marker[] = []

onMounted(async () => {
  const L = (await import('leaflet')).default

  // Initialize map
  const mapCenter = props.center || (props.markers.length > 0
    ? props.markers[0].position
    : { lat: 0, lng: 0 })

  map = L.map(mapId).setView([mapCenter.lat, mapCenter.lng], props.zoom)

  // Add tile layer
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors',
    maxZoom: 19,
  }).addTo(map)

  // Add markers
  updateMarkers()
})

const updateMarkers = async () => {
  if (!map) return

  const L = (await import('leaflet')).default

  // Clear existing markers
  markerInstances.forEach((marker) => marker.remove())
  markerInstances.length = 0

  // Add new markers
  props.markers.forEach((markerData) => {
    const marker = L.marker([markerData.position.lat, markerData.position.lng])
      .addTo(map!)

    if (markerData.title) {
      const popupContent = markerData.price
        ? `<div><strong>${markerData.title}</strong><br/>${formatCurrency(markerData.price)}</div>`
        : `<strong>${markerData.title}</strong>`

      marker.bindPopup(popupContent)
    }

    markerInstances.push(marker)
  })

  // Fit bounds if multiple markers
  if (props.markers.length > 1) {
    const bounds = L.latLngBounds(props.markers.map((m) => [m.position.lat, m.position.lng]))
    map!.fitBounds(bounds, { padding: [50, 50] })
  }
}

watch(() => props.markers, () => {
  updateMarkers()
}, { deep: true })

onUnmounted(() => {
  if (map) {
    map.remove()
  }
})
</script>
