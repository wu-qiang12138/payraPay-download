import Vue from "vue";
import VueRouter from "vue-router";
Vue.use(VueRouter);
const routes = [
  {
    path: "/",
    name: "proList",
    component: () => import("@/layout"),
  },
];

const router = new VueRouter({
  // mode: "history",
  routes,
});

export default router;
