import { ref, watchEffect } from 'vue'

const languageKey = 'cambio-de-turno-outbound-idioma'
const language = ref('es')

try {
  if (localStorage.getItem(languageKey) === 'en') language.value = 'en'
} catch {
  // The language picker still works when browser storage is unavailable.
}

watchEffect(() => {
  document.documentElement.lang = language.value
  try {
    localStorage.setItem(languageKey, language.value)
  } catch {
    // Keep the selected language for the current page.
  }
})

const messages = {
  "handover": ["Cambio de turno","Shift handover"],
  "language": ["Idioma","Language"],
  "intro": ["Deja claro qué pasó y qué tiene que hacer el próximo turno.","Explain what happened and what the next shift needs to do."],
  "outgoing": ["Turno saliente","Outgoing shift"],
  "incoming": ["Turno entrante","Incoming shift"],
  "chooseShift": ["Selecciona un turno","Select a shift"],
  "Mañana": ["Mañana","Morning"],
  "Tarde": ["Tarde","Afternoon"],
  "Noche": ["Noche","Night"],
  "Todas": ["Todas","All"],
  "Pendientes": ["Pendientes","Pending"],
  "Resueltas": ["Resueltas","Resolved"],
  "list": ["Tareas","Tasks"],
  "new": ["Registrar","Log"],
  "summary": ["Resumen","Summary"],
  "views": ["Vistas de Cambio de turno","Shift handover views"],
  "storage": ["El navegador no permite guardar los cambios. Se conservarán mientras esta página siga abierta.","Your browser cannot save changes. They will remain available while this page is open."],
  "tasks": ["Tareas del turno","Shift tasks"],
  "create": ["Nueva tarea","New task"],
  "filter": ["Filtrar por estado","Filter by status"],
  "empty": ["No hay tareas con este estado.","There are no tasks with this status."],
  "zone": ["Zona","Area"],
  "chooseZone": ["Selecciona una zona","Select an area"],
  "what": ["¿Dónde?","Where?"],
  "whatExample": ["Ej. Puesto 12","E.g. Station 12"],
  "nextQuestion": ["¿Qué queda por hacer?","What still needs to be done?"],
  "nextExample": ["Ej. Pedir reposición antes de iniciar la preparación","E.g. Request a refill before packing starts"],
  "save": ["Guardar incidencia","Save issue"],
  "invalid": ["Selecciona una zona e indica dónde y qué queda por hacer.","Select an area and specify where and what still needs to be done."],
  "summaryTitle": ["Resumen de turno","Shift summary"],
  "summaryText": ["Texto para entregar al siguiente turno","Text for the next shift"],
  "copy": ["Copiar resumen","Copy summary"],
  "copied": ["Resumen copiado.","Summary copied."],
  "copyFallback": ["El texto está seleccionado. Pulsa Ctrl+C para copiarlo.","The text is selected. Press Ctrl+C to copy it."],
  "done": ["Resuelta","Resolved"],
  "pending": ["Pendiente","Pending"],
  "remove": ["Borrar incidencia","Delete issue"],
  "next": ["Siguiente paso","Next step"],
  "reopen": ["Reabrir","Reopen"],
  "resolve": ["Marcar como resuelta","Mark as resolved"],
  "nonePending": ["No quedan incidencias pendientes.","There are no pending issues."],
  "pendingCount": ["Incidencias pendientes","Pending issues"],
}

function t(key) {
  return messages[key][language.value === 'en' ? 1 : 0]
}

export { language, t }
