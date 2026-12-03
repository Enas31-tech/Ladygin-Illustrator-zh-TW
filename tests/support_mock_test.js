// DOM simulation only; never reads real payment QR or performs network requests.
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const root = path.resolve(__dirname, '../support');
const config = fs.readFileSync(path.join(root, 'config.js'), 'utf8');
const main = fs.readFileSync(path.join(root, 'js/main.js'), 'utf8');
function run(change, available = []) {
  const requests = [];
  class Element {
    constructor(tag) { this.tag = tag; this.children = []; this._text = ''; this.classes = new Set(); this.classList = { add: c => this.classes.add(c) }; }
    set textContent(x) { this._text = x; this.children = []; }
    get textContent() { return this._text + this.children.map(x => x.textContent).join(''); }
    appendChild(x) { this.children.push(x); return x; }
    set src(s) { requests.push(s); this._src = s; if (available.includes(s)) this.onload(); else this.onerror(); }
  }
  const methods = new Element('div'), overall = new Element('div');
  const context = { window: {}, document: { getElementById: id => id === 'methods' ? methods : overall, createElement: tag => new Element(tag) } };
  vm.createContext(context); vm.runInContext(config, context);
  if (change) change(context.window.SUPPORT_CONFIG);
  vm.runInContext(main, context);
  return { methods, overall, requests };
}
let r = run();
assert.equal(r.methods.children.length, 3);
assert.equal(r.requests.length, 0);
assert(r.overall.textContent.includes('準備中'));
let enable = c => { c.methods[0].enabled = true; c.methods[0].recipient = 'TEST ONLY'; };
r = run(enable); assert.equal(r.requests.length, 1); assert(r.methods.children[0].textContent.includes('請勿轉帳'));
r = run(enable, ['assets/qr/taiwan-pay-bot.png']); assert(r.methods.children[0].textContent.includes('TEST ONLY')); assert(r.overall.textContent.includes('1 種'));
r = run(c => { c.methods[0].enabled = true; }); assert.equal(r.requests.length, 0);
r = run(c => { enable(c); c.methods[0].image = 'https://example.invalid/unverified.png'; }); assert.equal(r.requests.length, 0);
r = run(c => { c.methods.push(c.methods[0]); }); assert.equal(r.methods.children.length, 3);
console.log('PASS support DOM mock: default disabled, missing asset, local image callback, missing recipient, invalid URL and duplicate ID.');
