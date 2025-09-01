// stores/squareGrid.js
import { defineStore } from 'pinia'

export const useSquareGridStore = defineStore('squareGrid', {
  state: () => ({
    cols: 32,
    rows: 12,
    squares: [],
    colorDepth: 1,
    colorFormat: 'adafruit',
    outputLang: 'arduino',
    outputFormat: 'hex',
    palette: ['#000000', '#FFFFFF'], // default for 1-bit
  }),
  actions: {
    initGrid(cols, rows) {
      this.cols = cols
      this.rows = rows
      this.squares = Array(cols * rows).fill('#000000') // default black
    },
    setColor(index, color) {
      if (index >= 0 && index < this.squares.length) {
        this.squares[index] = color
      }
    },
    toggleColor(index) {
      if (this.colorDepth === 1) {
        this.squares[index] =
          this.squares[index] === '#000000' ? '#FFFFFF' : '#000000'
      }
    },
    setPalette(colors) {
      this.palette = colors
    },
    generateOutput() {
      if (this.colorDepth === 1) {
        return this.generate1Bit()
      } else {
        return this.generate16Bit()
      }
    },
    generate1Bit() {
      // pack bits into bytes
      const bytes = []
      for (let r = 0; r < this.rows; r++) {
        let byte = 0
        let bitCount = 0
        for (let c = 0; c < this.cols; c++) {
          const color = this.squares[r * this.cols + c]
          const bit = color === '#FFFFFF' ? 1 : 0
          byte = (byte << 1) | bit
          bitCount++
          if (bitCount === 8) {
            bytes.push(byte)
            byte = 0
            bitCount = 0
          }
        }
        if (bitCount > 0) {
          bytes.push(byte << (8 - bitCount)) // pad last byte
        }
      }
      return this.formatArray(bytes)
    },
    generate16Bit() {
      // Convert hex colors to 565 format
      const values = this.squares.map(hex => {
        const r = parseInt(hex.slice(1, 3), 16)
        const g = parseInt(hex.slice(3, 5), 16)
        const b = parseInt(hex.slice(5, 7), 16)
        const rgb565 = ((r & 0xF8) << 8) | ((g & 0xFC) << 3) | (b >> 3)
        return rgb565
      })
      return this.formatArray(values)
    },
    formatArray(values) {
      let lines = []
      if (this.colorDepth === 1) {
        // values = bytes
        const bytesPerRow = Math.ceil(this.cols / 8)
        for (let r = 0; r < this.rows; r++) {
          const start = r * bytesPerRow
          const rowVals = values.slice(start, start + bytesPerRow)
          lines.push(
            rowVals
              .map(v =>
                this.outputFormat === 'hex'
                  ? '0x' + v.toString(16).padStart(2, '0')
                  : '0b' + v.toString(2).padStart(8, '0')
              )
              .join(', ')
          )
        }
      } else {
        // 16-bit values
        for (let r = 0; r < this.rows; r++) {
          const start = r * this.cols
          const rowVals = values.slice(start, start + this.cols)
          lines.push(
            rowVals
              .map(v =>
                this.outputFormat === 'hex'
                  ? '0x' + v.toString(16).padStart(4, '0')
                  : '0b' + v.toString(2).padStart(16, '0')
              )
              .join(', ')
          )
        }
      }

      if (this.outputLang === 'arduino') {
        return `const uint16_t image[] = {\n  ${lines.join(',\n  ')}\n};`
      } else {
        return `image = [\n  ${lines.join(',\n  ')}\n]`
      }
    },
  },
})
