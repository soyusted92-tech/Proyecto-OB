import { computed, reactive, ref, watch } from 'vue'

const storageKey = 'cambio-de-turno-outbound-incidencias-v1'
const shiftsKey = 'cambio-de-turno-outbound-turnos-v1'
const examples = [
  { id: 1, zone: 'Embalaje', title: 'Faltan cajas medianas en dos puestos', next: 'Pedir reposición y confirmar que ambos puestos tienen cajas.', done: false },
  { id: 2, zone: 'Expedición', title: 'Quedan tres paquetes por revisar', next: 'Revisar las etiquetas antes de moverlos a la zona de salida.', done: false },
  { id: 3, zone: 'Recepción', title: 'Ya funciona el lector de la mesa 2', next: 'Se comprobó la lectura con una etiqueta de prueba.', done: true },
]

const storageError = ref(false)
const items = ref(examples)
try {
  const saved = JSON.parse(localStorage.getItem(storageKey))
  if (Array.isArray(saved)) items.value = saved
} catch {
  storageError.value = true
}
watch(items, (value) => {
  try {
    localStorage.setItem(storageKey, JSON.stringify(value))
    storageError.value = false
  } catch {
    storageError.value = true
  }
}, { deep: true })

const filters = ['Todas', 'Pendientes', 'Resueltas']
const zones = ['SHIP', 'PACK TO REBIN', 'AFE', 'SINGLE', 'DAMAGE OB']
const shifts = ['O1', 'O2', 'O3', 'O4', 'O5', 'O6', 'O7', 'O8', 'O9', 'O10']
const handover = reactive({ outgoing: '', incoming: '' })
const shiftsStorageError = ref(false)
try {
  const savedShifts = JSON.parse(localStorage.getItem(shiftsKey))
  if (shifts.includes(savedShifts?.outgoing)) handover.outgoing = savedShifts.outgoing
  if (shifts.includes(savedShifts?.incoming)) handover.incoming = savedShifts.incoming
} catch {
  shiftsStorageError.value = true
}
watch(handover, (value) => {
  try {
    localStorage.setItem(shiftsKey, JSON.stringify(value))
    shiftsStorageError.value = false
  } catch {
    shiftsStorageError.value = true
  }
})

const filter = ref('Todas')
const form = reactive({ zone: '', title: '', next: '' })
const pending = computed(() => items.value.filter((item) => !item.done))
const resolved = computed(() => items.value.filter((item) => item.done))
const visible = computed(() => {
  if (filter.value === 'Pendientes') return pending.value
  if (filter.value === 'Resueltas') return resolved.value
  return items.value
})
const summary = computed(() => {
  if (!pending.value.length) return 'Cambio de turno\n\nNo quedan incidencias pendientes.'
  const summaryZones = new Set([...zones, ...pending.value.map((item) => item.zone)])
  const details = [...summaryZones].map((zone) => {
    const notes = pending.value.filter((item) => item.zone === zone)
    if (!notes.length) return ''
    return [zone, ...notes.map((item) => `• ${item.title}\n  Siguiente paso: ${item.next}`)].join('\n')
  }).filter(Boolean)
  return ['Cambio de turno', `Incidencias pendientes: ${pending.value.length}`, ...details].join('\n\n')
})

function addIncident() {
  const id = Math.max(0, ...items.value.map((item) => item.id)) + 1
  items.value.unshift({ id, ...form, done: false })
  Object.assign(form, { zone: '', title: '', next: '' })
  filter.value = 'Todas'
}

function toggleResolved(id) {
  const item = items.value.find((item) => item.id === id)
  if (item) item.done = !item.done
}

function removeResolved(id) {
  items.value = items.value.filter((item) => item.id !== id || !item.done)
}

export { storageError, shiftsStorageError, filters, zones, shifts, handover, filter, form,
  pending, resolved, visible, summary, addIncident, toggleResolved, removeResolved }
