# Integrate a cabin control

The [cabin panel](../examples/cabin-panel/index.html) combines a dial and a window bank. Each leaf owns its native state. A host can listen to the composed `frost-value-change` event and read `detail.value`, then render a material-independent summary. It should not sample motion, warmth needle position or powder to infer state.

```js
await import('@brajesh31-dev/frost-signal-ui/dial');
await customElements.whenDefined('frost-dial');
const dial = document.querySelector('frost-dial');
dial.value = 36; // silent
dial.addEventListener('frost-value-change', ({detail}) => {
  document.querySelector('#target').textContent = String(detail.value);
});
```

A restored preset updates public values silently. A window bank is a three-bit value; avoid treating it as a percentage. A band is two endpoints, not two independent unordered settings. For information submitted by a host app, validate and put the model into named form fields under your own data handling policy. The illustration doesn't control any actual system. See [API](API.md), [Installation](INSTALLATION.md), and [Privacy](../PRIVACY.md).
