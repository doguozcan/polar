import '@adonisjs/core/types/http'

type ParamValue = string | number | bigint | boolean

export type ScannedRoutes = {
  ALL: {
    'home': { paramsTuple?: []; params?: {} }
    'locale.update': { paramsTuple?: []; params?: {} }
    'registration.create': { paramsTuple?: []; params?: {} }
    'registration.store': { paramsTuple?: []; params?: {} }
    'session.create': { paramsTuple?: []; params?: {} }
    'session.store': { paramsTuple?: []; params?: {} }
    'polls.index': { paramsTuple?: []; params?: {} }
    'polls.create': { paramsTuple?: []; params?: {} }
    'polls.store': { paramsTuple?: []; params?: {} }
    'polls.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'polls.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'votes.store': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'polls.close': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'session.destroy': { paramsTuple?: []; params?: {} }
  }
  GET: {
    'home': { paramsTuple?: []; params?: {} }
    'registration.create': { paramsTuple?: []; params?: {} }
    'session.create': { paramsTuple?: []; params?: {} }
    'polls.index': { paramsTuple?: []; params?: {} }
    'polls.create': { paramsTuple?: []; params?: {} }
    'polls.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  HEAD: {
    'home': { paramsTuple?: []; params?: {} }
    'registration.create': { paramsTuple?: []; params?: {} }
    'session.create': { paramsTuple?: []; params?: {} }
    'polls.index': { paramsTuple?: []; params?: {} }
    'polls.create': { paramsTuple?: []; params?: {} }
    'polls.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  POST: {
    'locale.update': { paramsTuple?: []; params?: {} }
    'registration.store': { paramsTuple?: []; params?: {} }
    'session.store': { paramsTuple?: []; params?: {} }
    'polls.store': { paramsTuple?: []; params?: {} }
    'votes.store': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'polls.close': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'session.destroy': { paramsTuple?: []; params?: {} }
  }
  DELETE: {
    'polls.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
}
declare module '@adonisjs/core/types/http' {
  export interface RoutesList extends ScannedRoutes {}
}