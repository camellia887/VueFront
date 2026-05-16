import { createWebHashHistory,createRouter } from "vue-router";
import home from "../pages/home.vue";
const routes = [
    {
        path:'/',
        redirect: '/home'
    },
    {
        path:'/home',
        component:home
    }
]
const router = createRouter({
    history:createWebHashHistory(),
    routes:routes
})
export default router;