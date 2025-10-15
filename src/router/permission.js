import router from "./index.js";
router.beforeEach((to, from, next) => {
  // if (to.path == "/") {
  //   next("/index");
  // }
  next();
});
