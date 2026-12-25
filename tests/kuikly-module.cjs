const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const ts = require(process.env.TYPESCRIPT_PATH || '/Applications/DevEco-Studio.app/Contents/tools/hvigor/hvigor/node_modules/typescript');

function load(name, dependencies) {
  const source = fs.readFileSync(`${__dirname}/../ohos/toast-native/src/main/ets/${name}.ets`, 'utf8');
  const output = ts.transpileModule(source, { compilerOptions: {
    module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020
  } }).outputText;
  const exports = {};
  vm.runInNewContext(output, { exports, require: key => dependencies[key] || {} });
  return exports;
}

(async () => {
  const opens = [], closes = [];
  const prompt = {
    openToast(options) {
      let finish;
      let fail;
      const result = new Promise((resolve, reject) => { finish = resolve; fail = reject; });
      opens.push({ options, finish, fail });
      return result;
    },
    closeToast(id) { closes.push(id); }
  };
  const context = { windowStage: { getMainWindowSync: () => ({
    getUIContext: () => ({ getPromptAction: () => prompt })
  }) } };
  const { GycToastPresenter } = load('GycToastPresenter', { '@kit.BasicServicesKit': { deviceInfo: { sdkApiVersion: 18 } } });
  let destroyed = 0;
  const { GycToastModule } = load('GycToastModule', {
    './GycToastPresenter': { GycToastPresenter },
    '@kuikly-open/render': { KuiklyRenderBaseModule: class {
      controller = { getUIAbilityContext: () => context };
      onDestroy() { destroyed++; }
    } }
  });
  const flush = async () => { for (let i = 0; i < 12; i++) await Promise.resolve(); };
  const show = (module, message, duration = 'SHORT') => module.call('show', JSON.stringify({ message, duration }), null);
  const a = new GycToastModule(), b = new GycToastModule();
  a.call('show', '{bad', null);
  show(a, 'ignored', 'INVALID');
  show(a, '   ');
  await flush();
  assert.equal(opens.length, 0);

  show(a, 'first');
  await flush();
  assert.equal(opens.length, 1);
  assert.equal(opens[0].options.duration, 2000);
  show(b, ' second ', 'LONG');
  a.onDestroy();
  show(a, 'late old-page message');
  opens[0].finish(1);
  await flush();
  assert.deepEqual(closes, [1], 'late old open must close before replacement');
  assert.equal(opens.length, 2, 'destroyed old module cannot replace the new page');
  assert.equal(opens[1].options.message, 'second');
  assert.equal(opens[1].options.duration, 3500);
  opens[1].finish(2);
  await flush();
  assert.deepEqual(closes, [1], 'old-page destroy must not close the new toast');
  b.onDestroy();
  show(b, 'late');
  await flush();
  assert.equal(opens.length, 2);
  assert.equal(destroyed, 2);

  const unavailable = new GycToastModule();
  unavailable.controller = null;
  show(unavailable, 'no context');
  await flush();
  assert.equal(opens.length, 2);
  const recovery = new GycToastModule();
  show(recovery, 'SDK failure');
  await flush();
  assert.equal(opens.length, 3);
  opens[2].fail(Error('openToast refused'));
  await flush();
  show(recovery, 'superseded before open');
  show(recovery, 'recovered');
  await flush();
  assert.equal(opens.length, 4, 'failed open must not block latest queued request');
  assert.equal(opens[3].options.message, 'recovered');
  opens[3].finish(3);
  await flush();
  recovery.onDestroy();
  for (const sdkApiVersion of [14, 17]) {
    const old = load('GycToastPresenter', { '@kit.BasicServicesKit': { deviceInfo: { sdkApiVersion } } });
    const displayed = [];
    const legacy = { windowStage: { getMainWindowSync: () => ({
      getUIContext: () => ({ getPromptAction: () => ({ showToast: opts => displayed.push({ ...opts }) }) })
    }) } };
    const presenter = old.GycToastPresenter.shared;
    presenter.show(legacy, 'discard');
    presenter.show(legacy, ' latest ', true);
    await flush();
    presenter.show(legacy, 'next');
    await flush();
    assert.deepEqual(displayed, [{ message: 'latest', duration: 3500 }, { message: 'next', duration: 2000 }]);
  }
  console.log('Toast bridge/presenter: malformed input, durations, late open replacement and destroyed-page ownership passed');
})().catch(error => { console.error(error); process.exitCode = 1; });
