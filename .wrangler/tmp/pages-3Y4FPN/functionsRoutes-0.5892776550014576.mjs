import { onRequestGet as __orcamento_api_orcamentos_js_onRequestGet } from "/home/claude/machadofilmsweb/functions/orcamento/api/orcamentos.js"
import { onRequestPut as __orcamento_api_orcamentos_js_onRequestPut } from "/home/claude/machadofilmsweb/functions/orcamento/api/orcamentos.js"
import { onRequestGet as __app_api__colecao__js_onRequestGet } from "/home/claude/machadofilmsweb/functions/app/api/[colecao].js"
import { onRequestPut as __app_api__colecao__js_onRequestPut } from "/home/claude/machadofilmsweb/functions/app/api/[colecao].js"
import { onRequest as __app__middleware_js_onRequest } from "/home/claude/machadofilmsweb/functions/app/_middleware.js"
import { onRequest as __orcamento__middleware_js_onRequest } from "/home/claude/machadofilmsweb/functions/orcamento/_middleware.js"

export const routes = [
    {
      routePath: "/orcamento/api/orcamentos",
      mountPath: "/orcamento/api",
      method: "GET",
      middlewares: [],
      modules: [__orcamento_api_orcamentos_js_onRequestGet],
    },
  {
      routePath: "/orcamento/api/orcamentos",
      mountPath: "/orcamento/api",
      method: "PUT",
      middlewares: [],
      modules: [__orcamento_api_orcamentos_js_onRequestPut],
    },
  {
      routePath: "/app/api/:colecao",
      mountPath: "/app/api",
      method: "GET",
      middlewares: [],
      modules: [__app_api__colecao__js_onRequestGet],
    },
  {
      routePath: "/app/api/:colecao",
      mountPath: "/app/api",
      method: "PUT",
      middlewares: [],
      modules: [__app_api__colecao__js_onRequestPut],
    },
  {
      routePath: "/app",
      mountPath: "/app",
      method: "",
      middlewares: [__app__middleware_js_onRequest],
      modules: [],
    },
  {
      routePath: "/orcamento",
      mountPath: "/orcamento",
      method: "",
      middlewares: [__orcamento__middleware_js_onRequest],
      modules: [],
    },
  ]