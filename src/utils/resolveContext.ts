import { IContext } from "../interface/context.interface";

export default function resolveContext(ctx: any): IContext {
  const result: any = {};

  if (ctx?.body ?? ctx?.request?.body) {
    result.body = ctx.body ?? ctx.request.body;
  }

  if (ctx?.query ?? ctx?.request?.query) {
    result.query = ctx.query ?? ctx.request.query;
  }

  if (ctx?.params) {
    result.params = ctx.params;
  }

  if (ctx?.url ?? ctx?.request?.url) {
    result.url = ctx.url ?? ctx.request.url;
  }

  if (ctx?.method ?? ctx?.request?.method) {
    result.method = ctx.method ?? ctx.request.method;
  }

  if (ctx?.headers ?? ctx?.request?.headers) {
    result.headers = ctx.headers ?? ctx.request.headers;
  }

  return result;
}
