export function log(method, url, status, started) {
  console.log(`${method} ${url} ${status} ${Date.now() - started}ms`);
}
