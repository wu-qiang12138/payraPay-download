import Vue from "vue";
import App from "./App.vue";
import router from "./router";
import store from "./store";
import "@/assets/css/reset.less";
import jsBridge from "@/utils/jsbridge";
import "lib-flexible";
import axios from "axios";
import "@/router/permission";
import "animate.css";
Vue.config.productionTip = false;
Vue.prototype.$axios = axios;
Vue.prototype.$jsBridge = jsBridge;
import clipboard from "clipboard";
Vue.prototype.clipboard = clipboard;
import VueHtml5Plus from "vue-html5plus";
Vue.use(VueHtml5Plus);
new Vue({
  router,
  store,
  render: (h) => h(App),
}).$mount("#app");
