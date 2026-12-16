// Charts drawn with unovis. They are a separate entry so apps that never
// draw a chart don't install unovis: an app that uses them installs
// @unovis/ts and @unovis/vue (optional peer dependencies) and imports
// from 'nom-ui-vue/charts'.
export { default as AreaChart } from './components/chart/AreaChart.vue'
export { default as BarChart } from './components/chart/BarChart.vue'
export { default as DonutChart } from './components/chart/DonutChart.vue'
export type { ChartRow, ChartSeries } from './components/chart'
// For an app that builds its own unovis tooltip HTML.
export { escapeHtml } from './components/chart/utils'
