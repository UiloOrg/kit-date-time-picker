import '../../../../commons/tokens/src/styles/tokens.css';
import { createApp } from 'vue';

import BasicDemo from '../../examples/BasicDemo.vue';
import SecondsDemo from '../../examples/SecondsDemo.vue';

const demo = new URLSearchParams(window.location.search).get('demo');
createApp(demo === 'seconds' ? SecondsDemo : BasicDemo).mount('#app');
