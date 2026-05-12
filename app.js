import Store from "./services/store.js";
import API from "./services/api.js";
import { loadData } from "./services/menu.js";
import Router from "./services/route.js";

window.app = {};
app.store = Store;
app.router = Router;
//It's better to wait for the event for manipulation
window.addEventListener("DOMContentLoaded", () => {
  loadData();
  app.router.init();
});
