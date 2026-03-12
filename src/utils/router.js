// SPA Router (hash-based)
export class Router {
  constructor() {
    this.routes = {};
    this.currentPage = null;
    window.addEventListener('hashchange', () => this.handleRoute());
  }

  on(path, handler) {
    this.routes[path] = handler;
    return this;
  }

  navigate(path) {
    window.location.hash = path;
  }

  handleRoute() {
    const hash = window.location.hash.slice(1) || '/';
    const app = document.getElementById('app');

    if (this.currentPage) {
      app.classList.add('page-exit');
      setTimeout(() => {
        app.classList.remove('page-exit');
        this._renderRoute(hash, app);
      }, 280);
    } else {
      this._renderRoute(hash, app);
    }
  }

  _renderRoute(hash, app) {
    const handler = this.routes[hash] || this.routes['/'];
    if (handler) {
      app.innerHTML = '';
      handler(app);
      app.classList.add('page-enter');
      setTimeout(() => app.classList.remove('page-enter'), 600);
      this.currentPage = hash;
    }
  }

  start() {
    this.handleRoute();
  }
}
