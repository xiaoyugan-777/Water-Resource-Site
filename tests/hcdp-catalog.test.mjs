import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const script = readFileSync(new URL('../assets/js/rainfall-query.js', import.meta.url), 'utf8');
function catalog(fetch) {
  const window = {};
  vm.runInNewContext(script, {window, fetch, URL, AbortSignal});
  return window.HCDPRainfall;
}

for (const key of ['rainfall', 'temperature']) {
  test(key + ' uses newer monthly files and keeps local history', async () => {
    const api = catalog(async () => ({ok:true, json:async () => ({
      version:1, latest:'2026-11', months:['2026-11','2026-10'],
    })}));
    const local = new URL('https://example.org/data/');
    assert.deepEqual([...await api.syncMonths(key, ['2026-10'])], ['2026-11','2026-10']);
    assert.ok(api.monthFolder(key,'2026-11',local).pathname.endsWith('/'+key+'-monthly/2026-11/'));
    assert.equal(api.monthFolder(key,'2026-10',local),local);
  });
  test(key + ' tolerates offline or malformed mirror', async () => {
    const local = ['2026-10'];
    for (const fetch of [async () => {throw Error('offline')}, async () => ({ok:true,json:async () => ({version:1,latest:'bad',months:['bad']})})]) {
      assert.equal(await catalog(fetch).syncMonths(key, local), local);
    }
  });
}
