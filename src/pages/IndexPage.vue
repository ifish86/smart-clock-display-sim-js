<template>
  <div class="q-pa-md">
    <div class="q-gutter-md">
      <q-input v-model.number="cols" label="Columns" type="number" dense />
      <q-input v-model.number="rows" label="Rows" type="number" dense />
      <q-select
        v-model="grid.colorDepth"
        :options="[1, 16]"
        label="Color Depth"
        dense
      />
      <q-select
        v-if="grid.colorDepth === 16"
        v-model="grid.colorFormat"
        :options="['adafruit', 'fastled']"
        label="Color Format"
        dense
      />
      <q-select
        v-model="grid.outputLang"
        :options="['arduino', 'python']"
        label="Output Language"
        dense
      />
      <q-select
        v-model="grid.outputFormat"
        :options="['hex', 'binary']"
        label="Output Format"
        dense
      />
      <q-btn label="Create Grid" @click="createGrid" />
    </div>

    <!-- Grid -->
    <div
      class="grid"
      :style="`grid-template-columns: repeat(${grid.cols}, 1fr)`"
    >
      <div
        v-for="(color, index) in grid.squares"
        :key="index"
        class="square"
        :style="{ backgroundColor: color }"
        @click="handleSquareClick(index)"
      />
    </div>

    <!-- Color Picker for 16-bit -->
    <div v-if="grid.colorDepth === 16" class="q-mt-md">
      <q-color v-model="selectedColor" />
    </div>

   <!-- Output -->
    <div class="q-mt-md">
      <q-card>
        <q-card-section class="row items-center justify-between">
          <div class="text-subtitle1">Generated Array</div>
          <q-btn
            dense
            flat
            icon="content_copy"
            @click="copyToClipboard"
            label="Copy"
          />
        </q-card-section>
        <q-separator />
        <q-card-section>
          <pre>{{ grid.generateOutput() }}</pre>
        </q-card-section>
      </q-card>
    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useSquareGridStore } from 'stores/squareGrid'

const grid = useSquareGridStore()
const cols = ref(grid.cols)
const rows = ref(grid.rows)
const selectedColor = ref('#42A5F5')

function createGrid() {
  grid.initGrid(cols.value, rows.value)
}

function handleSquareClick(index) {
  if (grid.colorDepth === 1) {
    grid.toggleColor(index)
  } else {
    grid.setColor(index, selectedColor.value)
  }
}

function copyToClipboard() {
  navigator.clipboard.writeText(grid.generateOutput())
}

</script>

<style scoped>
.grid {
  display: grid;
  gap: 4px;
  margin-top: 16px;
}
.square {
  aspect-ratio: 1 / 1;
  width: 100%;
  cursor: pointer;
  border: 1px solid #aaa;
}
</style>
