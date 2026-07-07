import { createPinia } from 'pinia';
import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import './styles.css';
import { installGlobalLoggerHooks, logger } from './plugins/logger';
installGlobalLoggerHooks();
const app = createApp(App);
app.use(createPinia());
app.use(router);
app.mount('#app');
logger.info('Application mounted', {
    app: 'ZeroOneDataView',
    mode: import.meta.env.MODE,
});
