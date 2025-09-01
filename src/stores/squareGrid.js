import { defineStore } from 'pinia'

export const useSquareGridStore = defineStore('squareGrid', {
  state: () => ({
    cols: 32,
    rows: 12,
    squares: []
  }),
  actions: {
    initGrid(cols, rows) {
      this.cols = cols
      this.rows = rows
      this.squares = Array(cols * rows).fill('#ccc') // default color
    },
    setColor(index, color) {
      if (index >= 0 && index < this.squares.length) {
        this.squares[index] = color
      }
    },
    toggleColor(index) {
      this.squares[index] = this.squares[index] === '#ccc' ? '#42A5F5' : '#ccc'
    }
  }
})
