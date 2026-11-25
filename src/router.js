import { createRouter, createWebHashHistory } from 'vue-router'
import IncidentsView from './views/IncidentsView.vue'
import RegisterView from './views/RegisterView.vue'
import SummaryView from './views/SummaryView.vue'

export default createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', redirect: { name: 'list' } },
    { path: '/incidencias', name: 'list', component: IncidentsView },
    { path: '/registrar', name: 'new', component: RegisterView },
    { path: '/resumen', name: 'summary', component: SummaryView },
  ],
})
