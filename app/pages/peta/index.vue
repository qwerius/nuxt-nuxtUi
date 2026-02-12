<script setup lang="ts">
import { ref, onMounted } from 'vue'
import 'ol/ol.css'
import Map from 'ol/Map'
import View from 'ol/View'
import TileLayer from 'ol/layer/Tile'
import OSM from 'ol/source/OSM'
import { useGeographic } from 'ol/proj'

definePageMeta({
    layout: 'dashboard',
    title: 'Map Dashboard',
    middleware: ['auth']
})

useSeoMeta({
    title: 'Map Dashboard',
})

const mapElement = ref<HTMLDivElement | null>(null)
let map: Map

onMounted(() => {
    if (!mapElement.value) return;

    // Mengaktifkan sistem koordinat geografis
    useGeographic();  // Ini memberitahukan OpenLayers bahwa kita bekerja dengan koordinat lon, lat

    // Inisialisasi peta dengan hanya satu layer OSM
    map = new Map({
        target: mapElement.value,
        layers: [
            new TileLayer({
                source: new OSM()  // Layer OpenStreetMap
            })
        ],
        view: new View({
            center: [109.926, -1.761],  // Koordinat geografis (Lon, Lat)
            zoom: 12  // Tingkat zoom awal
        })
    });
});
</script>

<template>
    <UDashboardPanel id="map">
        <template #header>
            <DashboardHeader />
        </template>
        <template #body>
            <UPage>
                <!-- Menampilkan peta -->
                <div ref="mapElement" class="w-full h-150 rounded-lg"></div>
            </UPage>
        </template>
    </UDashboardPanel>
</template>
