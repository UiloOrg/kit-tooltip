import { createApp } from 'vue';

import BasicDemo from '../../examples/BasicDemo.vue';
import ControlledDemo from '../../examples/ControlledDemo.vue';
import DelayDemo from '../../examples/DelayDemo.vue';
import PlacementDemo from '../../examples/PlacementDemo.vue';
import TriggerDemo from '../../examples/TriggerDemo.vue';

import CoverageDemo from './CoverageDemo.vue';

if (new URLSearchParams(window.location.search).get('demo') === 'coverage') {
  const coverage = document.createElement('div');
  coverage.id = 'coverage';
  document.body.appendChild(coverage);
  createApp(CoverageDemo).mount(coverage);
}

createApp(BasicDemo).mount('#app');

for (const [id, component] of [
  ['placement', PlacementDemo],
  ['trigger', TriggerDemo],
  ['delay', DelayDemo],
  ['controlled', ControlledDemo],
] as const) {
  const container = document.createElement('div');
  container.id = id;
  document.body.appendChild(container);
  createApp(component).mount(container);
}
