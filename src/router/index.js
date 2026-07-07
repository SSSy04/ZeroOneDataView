import { createRouter, createWebHashHistory } from 'vue-router';
import DataView from '@/views/DataView/index.vue';
const router = createRouter({
    history: createWebHashHistory(),
    routes: [
        {
            path: '/',
            name: 'DataView',
            component: DataView,
        },
        {
            path: '/:pathMatch(.*)*',
            redirect: '/',
        },
    ],
});
export default router;
