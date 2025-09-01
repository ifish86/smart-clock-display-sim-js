<template>
  <div class="q-pa-md">
    <div class="q-gutter-md">
      <q-input v-model.number="cols" label="Columns" type="number" dense />
      <q-input v-model.number="rows" label="Rows" type="number" dense />
      <q-btn label="Create Grid" @click="createGrid" />
    </div>

    <div
      class="grid"
      :style="`grid-template-columns: repeat(${grid.cols}, 1fr)`"
    >
      <div
        v-for="(color, index) in grid.squares"
        :key="index"
        class="square"
        :style="{ backgroundColor: color }"
        @click="grid.toggleColor(index)"
      />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useSquareGridStore } from 'stores/squareGrid'

const grid = useSquareGridStore()
const cols = ref(grid.cols)
const rows = ref(grid.rows)

function createGrid() {
  grid.initGrid(cols.value, rows.value)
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
