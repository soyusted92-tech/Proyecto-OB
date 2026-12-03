import { defineStore } from 'pinia'

const storageKey = 'cambio-de-turno-outbound-incidencias-v1'
const shiftsKey = 'cambio-de-turno-outbound-turnos-v1'
const apiUrl = 'https://jsonplaceholder.typicode.com/todos?_limit=5'
const examples = [
  { id: 1, zone: 'Embalaje', title: 'Faltan cajas medianas en dos puestos', next: 'Pedir reposición y confirmar que ambos puestos tienen cajas.', done: false },
  { id: 2, zone: 'Expedición', title: 'Quedan tres paquetes por revisar', next: 'Revisar las etiquetas antes de moverlos a la zona de salida.', done: false },
  { id: 3, zone: 'Recepción', title: 'Ya funciona el lector de la mesa 2', next: 'Se comprobó la lectura con una etiqueta de prueba.', done: true },
]

export const useOutboundStore = defineStore('outbound', {
  state: () => ({ items: [], filter: 'Todas', form: { zone: '', title: '', next: '' }, handover: { outgoing: '', incoming: '' }, storageError: false, shiftsStorageError: false, loading: false, apiError: false, initialized: false }),
  getters: {
    pending: (state) => state.items.filter((item) => !item.done),
    resolved: (state) => state.items.filter((item) => item.done),
    visible: (state) => state.filter === 'Pendientes' ? state.items.filter((item) => !item.done) : state.filter === 'Resueltas' ? state.items.filter((item) => item.done) : state.items,
    summary: (state) => {
      const pending = state.items.filter((item) => !item.done)
      if (!pending.length) return 'Cambio de turno\n\nNo quedan incidencias pendientes.'
      return ['Cambio de turno', `Incidencias pendientes: ${pending.length}`, ...pending.map((item) => `${item.zone}\n• ${item.title}\n  Siguiente paso: ${item.next}`)].join('\n\n')
    },
  },
  actions: {
    async initialize() {
      if (this.initialized) return
      this.initialized = true
      try {
        const saved = JSON.parse(localStorage.getItem(storageKey))
        this.items = Array.isArray(saved) ? saved : await this.fetchIncidents()
      } catch { this.storageError = true; this.items = examples }
      try {
        const savedShifts = JSON.parse(localStorage.getItem(shiftsKey))
        if (savedShifts) this.handover = { ...this.handover, ...savedShifts }
      } catch { this.shiftsStorageError = true }
    },
    async fetchIncidents() {
      this.loading = true
      try {
        const response = await fetch(apiUrl)
        if (!response.ok) throw new Error(`API respondió ${response.status}`)
        const todos = await response.json()
        return todos.map((todo, index) => ({ id: todo.id, zone: zones[index % zones.length], title: todo.title, next: todo.completed ? 'Verificar que la incidencia queda cerrada.' : 'Revisar y dejar seguimiento al siguiente turno.', done: todo.completed }))
      } catch { this.apiError = true; return examples } finally { this.loading = false }
    },
    persist() {
      try { localStorage.setItem(storageKey, JSON.stringify(this.items)); this.storageError = false } catch { this.storageError = true }
      try { localStorage.setItem(shiftsKey, JSON.stringify(this.handover)); this.shiftsStorageError = false } catch { this.shiftsStorageError = true }
    },
    addIncident() { const id = Math.max(0, ...this.items.map((item) => item.id)) + 1; this.items.unshift({ id, ...this.form, done: false }); this.form = { zone: '', title: '', next: '' }; this.filter = 'Todas'; this.persist() },
    toggleResolved(id) { const item = this.items.find((item) => item.id === id); if (item) item.done = !item.done; this.persist() },
    removeResolved(id) { this.items = this.items.filter((item) => item.id !== id || !item.done); this.persist() },
  },
})

export const filters = ['Todas', 'Pendientes', 'Resueltas']
export const zones = ['SHIP', 'PACK TO REBIN', 'AFE', 'SINGLE', 'DAMAGE OB']
export const shifts = ['O1', 'O2', 'O3', 'O4', 'O5', 'O6', 'O7', 'O8', 'O9', 'O10']
