// Adds the CARTO Basemaps key to every CARTO tile URL on the page.
(function () {
  var KEY = 'cb1_5j62_1_d91e51f3a63c90d1629c1292';
  if (!window.L || !L.TileLayer) return;

  function fix(url) {
    if (typeof url !== 'string' || url.indexOf('basemaps.cartocdn.com') === -1 || url.indexOf('key=') !== -1) return url;
    var m = url.match(/cartocdn\.com\/(?:rastertiles\/)?([a-z_]+)\//);
    if (!m) return url;
    return 'https://basemaps.cartocdn.com/rastertiles/' + m[1] + '/{z}/{x}/{y}.png?key=' + KEY;
  }

  var init = L.TileLayer.prototype.initialize;
  L.TileLayer.prototype.initialize = function (url, options) { return init.call(this, fix(url), options); };

  var setUrl = L.TileLayer.prototype.setUrl;
  L.TileLayer.prototype.setUrl = function (url, noRedraw) { return setUrl.call(this, fix(url), noRedraw); };
})();