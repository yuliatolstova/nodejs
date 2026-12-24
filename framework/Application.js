const http = require("http");
const EventEmitter = require("events");

module.exports = class Application {
  constructor() {
    this.emitter = new EventEmitter();
    this.server = this._creacteServer();
    this.middlewares = [];
  }

  use(middleware) {
    this.middlewares.push(middleware);
  }

  _creacteServer() {
    return http.createServer((req, res) => {
      let body = "";
      req.on("data", (chunk) => {
        body += chunk;
      });

      req.on("end", () => {
        if (body) {
          req.body = JSON.parse(body);
        }

        this.middlewares.forEach((middleware) => {
          middleware(req, res);
        });

        const emitted = this.emitter.emit(
          this._getRouteMask(req.pathname, req.method),
          req,
          res,
        );

        if (!emitted) {
          res.end();
        }
      });
    });
  }

  _getRouteMask(path, method) {
    return `[${path}]:[${method}]`;
  }

  //   endpoint = {
  //     '/users': {
  //         'GET': handler
  //     }
  //   }

  addRouter(router) {
    Object.entries(router.endpoints).forEach(([path, methods]) => {
      Object.entries(methods).forEach(([method, handler]) => {
        this.emitter.on(this._getRouteMask(path, method), (req, res) => {
          handler(req, res);
        });
      });
    });
  }

  listen(port, callback) {
    this.server.listen(port, callback);
  }
};
