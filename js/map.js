// The world map: every country outlined, zoom/pan, click to pick a country,
// pins, routes and coloured reveals. Uses the d3 and topojson globals.
/* global d3, topojson */

const NAME_FIX = {
  CD: 'DR Congo', CG: 'Republic of the Congo', CI: "Côte d'Ivoire", MM: 'Myanmar', KP: 'North Korea',
  KR: 'South Korea', LA: 'Laos', PS: 'Palestine', TL: 'Timor-Leste', CZ: 'Czechia', TR: 'Türkiye',
  US: 'United States', GB: 'United Kingdom', MK: 'North Macedonia', SZ: 'Eswatini', CV: 'Cabo Verde',
  XK: 'Kosovo', TT: 'Trinidad & Tobago', BA: 'Bosnia & Herzegovina', VA: 'Vatican City', RU: 'Russia',
  SY: 'Syria', IR: 'Iran', VN: 'Vietnam', BO: 'Bolivia', VE: 'Venezuela', TZ: 'Tanzania', MD: 'Moldova',
  FM: 'Micronesia', BN: 'Brunei', AG: 'Antigua & Barbuda', KN: 'St Kitts & Nevis', VC: 'St Vincent & Grenadines',
  ST: 'São Tomé & Príncipe', HM: 'Heard & McDonald Is.', UM: 'US Minor Outlying Is.', FK: 'Falkland Islands',
  TF: 'French Southern Lands', SH: 'St Helena', PM: 'St Pierre & Miquelon', WF: 'Wallis & Futuna',
  SJ: 'Svalbard', IO: 'British Indian Ocean Terr.', VG: 'British Virgin Is.', VI: 'US Virgin Is.',
};
let dn;
try { dn = new Intl.DisplayNames(['en'], { type: 'region' }); } catch { dn = null; }

export function bearingArrow(deg) {
  return `<svg class="arrow" viewBox="-8 -8 16 16" width="18" height="18" style="transform:rotate(${Math.round(deg)}deg)" aria-label="bearing ${Math.round(deg)}°"><path d="M-1 7h2V-2h3L0-7-4-2h3z" fill="currentColor" shape-rendering="crispEdges"/></svg>`;
}

const PIN = 'M0 0L-14 -18V-34H-10V-38H10V-34H14V-18Z';
const PIN_CROSS = 'M-3 -33h6v5h5v6H3v5h-6v-5h-5v-6h5Z';

export class WorldMap {
  constructor(topo) {
    this.W = 1000;
    this.names = {};
    this.listeners = {};
    this.interactive = false;
    this.k = 1;
    this.lastPin = null;

    // Merge every geometry that shares an ISO code (Somaliland → SO, etc.)
    const geoms = topo.objects.countries.geometries;
    const byId = d3.group(geoms, g => g.id);
    this.features = [...byId].map(([id, gs]) => {
      const f = { type: 'Feature', id, properties: { n: gs[0].properties.n }, geometry: topojson.merge(topo, gs) };
      return f;
    });
    this.byId = new Map(this.features.map(f => [f.id, f]));
    for (const f of this.features) this.names[f.id] = this.nameOf(f.id, f.properties.n);

    // Main-landmass centroid (largest polygon) for distances and bearings
    this.centers = new Map();
    for (const f of this.features) {
      const polys = f.geometry.type === 'MultiPolygon' ? f.geometry.coordinates : [f.geometry.coordinates];
      let best = null, bestA = -1;
      for (const p of polys) {
        const poly = { type: 'Polygon', coordinates: p };
        const a = d3.geoArea(poly);
        if (a > bestA && a < 2 * Math.PI) { bestA = a; best = poly; }
      }
      this.centers.set(f.id, d3.geoCentroid(best || f));
    }

    this.projection = d3.geoNaturalEarth1().fitWidth(this.W, { type: 'Sphere' });
    this.path = d3.geoPath(this.projection);
    const land = { type: 'FeatureCollection', features: this.features };
    const [[, y0], [, y1]] = this.path.bounds(land);
    this.y0 = Math.floor(y0) - 8; this.H = Math.ceil(y1 - y0) + 16;
    this.build();
  }

  nameOf(id, fallback) {
    if (NAME_FIX[id]) return NAME_FIX[id];
    try { const n = dn && dn.of(id); if (n && n !== id) return n; } catch { /* ignore */ }
    return fallback || id;
  }
  name(id) { return this.names[id] || id; }
  has(id) { return this.byId.has(id); }
  on(evt, fn) { this.listeners[evt] = fn; }
  emit(evt, ...a) { this.listeners[evt] && this.listeners[evt](...a); }

  build() {
    const { W, H, y0 } = this;
    const wrap = this.el = document.createElement('div');
    wrap.className = 'map';
    wrap.innerHTML = `
      <svg class="map-svg" viewBox="0 ${y0} ${W} ${H}" preserveAspectRatio="xMidYMid meet" role="application" aria-label="World map. Click a country to select it.">
        <defs>
          <pattern id="waves" width="24" height="12" patternUnits="userSpaceOnUse">
            <path d="M2 6h3v-1h3v1h3" stroke="#7fd3cc" stroke-opacity=".28" fill="none" shape-rendering="crispEdges"/>
            <path d="M14 11h3v-1h3v1h3" stroke="#0b3f45" stroke-opacity=".35" fill="none" shape-rendering="crispEdges"/>
          </pattern>
          <filter id="glow"><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        <rect class="ocean" x="-2000" y="-2000" width="5000" height="5000"/>
        <g class="zoom-layer">
          <rect class="ocean-pattern" x="-2000" y="-2000" width="5000" height="5000" fill="url(#waves)"/>
          <path class="graticule"/>
          <path class="sphere"/>
          <g class="countries"></g>
          <g class="tiny"></g>
          <g class="routes"></g>
          <g class="pins"></g>
        </g>
      </svg>
      <div class="map-tip" hidden></div>
      <div class="map-ctrl">
        <button class="mbtn" data-z="in" aria-label="Zoom in">+</button>
        <button class="mbtn" data-z="out" aria-label="Zoom out">−</button>
        <button class="mbtn" data-z="reset" aria-label="Reset view">⌂</button>
      </div>
      <div class="map-toast" hidden></div>`;
    const svg = this.svg = d3.select(wrap.querySelector('svg'));
    this.g = svg.select('.zoom-layer');
    this.g.select('.graticule').attr('d', this.path(d3.geoGraticule10()));
    this.g.select('.sphere').attr('d', this.path({ type: 'Sphere' }));

    const self = this;
    this.countrySel = this.g.select('.countries').selectAll('path')
      .data(this.features).join('path')
      .attr('class', 'country').attr('data-id', d => d.id).attr('d', this.path);

    // Hit targets for countries too small to click
    const tiny = this.features
      .map(f => ({ f, a: this.path.area(f), c: this.projection(this.centers.get(f.id)) }))
      .filter(d => d.a < 10 && d.c);
    this.tinySel = this.g.select('.tiny').selectAll('circle')
      .data(tiny).join('circle')
      .attr('class', 'tiny-hit').attr('data-id', d => d.f.id)
      .attr('cx', d => d.c[0]).attr('cy', d => d.c[1]).attr('r', 4);

    this.zoom = d3.zoom()
      .scaleExtent([1, 30])
      .translateExtent([[-80, y0 - 40], [W + 80, y0 + H + 40]])
      .clickDistance(6)
      .on('zoom', e => {
        this.k = e.transform.k;
        this.g.attr('transform', e.transform);
        this.el.style.setProperty('--k', this.k);
        this.tinySel.attr('r', 4.5 / this.k);
        this.g.selectAll('.pin').attr('transform', function () { return `translate(${this.dataset.x},${this.dataset.y}) scale(${0.62 / self.k})`; });
        this.g.selectAll('.pin-label').attr('transform', function () { return `translate(${this.dataset.x},${this.dataset.y}) scale(${1 / self.k})`; });
        this.hideTip();
      });
    svg.call(this.zoom).on('dblclick.zoom', null);

    svg.on('click', e => {
      if (!this.interactive) return;
      const id = e.target && e.target.dataset && e.target.dataset.id;
      if (!id) { this.toast('That’s open ocean — pick a country'); return; }
      let pt = d3.pointer(e, this.g.node());
      if (e.target.tagName === 'circle') pt = [+e.target.getAttribute('cx'), +e.target.getAttribute('cy')];
      this.emit('pick', id, pt);
    });
    svg.on('pointermove', e => {
      const id = e.target && e.target.dataset && e.target.dataset.id;
      if (!id || e.pointerType === 'touch') { this.hideTip(); this.hover(null); return; }
      this.hover(id);
      const r = wrap.getBoundingClientRect();
      this.showTip(this.name(id), e.clientX - r.left, e.clientY - r.top);
    });
    svg.on('pointerleave', () => { this.hideTip(); this.hover(null); });

    wrap.querySelector('.map-ctrl').addEventListener('click', e => {
      const z = e.target.closest('[data-z]'); if (!z) return;
      const t = svg.transition().duration(300);
      if (z.dataset.z === 'in') this.zoom.scaleBy(t, 1.8);
      else if (z.dataset.z === 'out') this.zoom.scaleBy(t, 1 / 1.8);
      else this.reset();
    });
  }

  hover(id) {
    if (this._hov === id) return;
    if (this._hov) this.paths(this._hov).classed('hov', false);
    this._hov = id;
    if (id && this.interactive) this.paths(id).classed('hov', true).raise();
  }
  paths(id) { return this.countrySel.filter(d => d.id === id); }
  showTip(text, x, y) {
    const tip = this.el.querySelector('.map-tip');
    tip.textContent = text; tip.hidden = false;
    tip.style.transform = `translate(${Math.round(x + 14)}px, ${Math.round(y - 30)}px)`;
  }
  hideTip() { const t = this.el.querySelector('.map-tip'); if (t) t.hidden = true; }
  toast(msg) {
    const t = this.el.querySelector('.map-toast');
    t.textContent = msg; t.hidden = false;
    clearTimeout(this._toast);
    this._toast = setTimeout(() => (t.hidden = true), 1600);
  }

  setInteractive(on) { this.interactive = on; this.el.classList.toggle('locked', !on); if (!on) this.hover(null); }

  // ── state painting ──
  clear() {
    this.countrySel.attr('class', 'country').style('fill', null);
    this.tinySel.attr('class', 'tiny-hit').style('fill', null);
    this.g.select('.pins').selectAll('*').remove();
    this.g.select('.routes').selectAll('*').remove();
    this.lastPin = null;
    this.hideTip();
  }
  select(id) {
    this.countrySel.classed('sel', false); this.tinySel.classed('sel', false);
    if (!id) return;
    this.paths(id).classed('sel', true).raise();
    this.tinySel.filter(d => d.f.id === id).classed('sel', true);
  }
  paint(id, cls, color) {
    const p = this.paths(id).classed(cls, true);
    if (color) p.style('fill', color);
    const c = this.tinySel.filter(d => d.f.id === id).classed(cls, true);
    if (color) c.style('fill', color);
    return p;
  }
  unpaint(cls) {
    this.countrySel.filter(`.${cls}`).classed(cls, false).style('fill', null);
    this.tinySel.filter(`.${cls}`).classed(cls, false).style('fill', null);
  }

  // ── pins ──
  pin(pt, { kind = 'temp', color = '#d8412f', label = '' } = {}) {
    const layer = this.g.select('.pins');
    if (kind === 'temp') layer.selectAll('.pin.temp, .pin-label.temp').remove();
    const g = layer.append('g').attr('class', `pin ${kind}`)
      .attr('data-x', pt[0]).attr('data-y', pt[1])
      .attr('transform', `translate(${pt[0]},${pt[1]}) scale(${0.62 / this.k})`);
    const inner = g.append('g').attr('class', 'pin-drop');
    inner.append('ellipse').attr('class', 'pin-shadow').attr('rx', 9).attr('ry', 3);
    inner.append('path').attr('d', PIN).attr('fill', color).attr('class', 'pin-body');
    inner.append('path').attr('d', PIN_CROSS).attr('fill', '#fff6dd');
    if (label) {
      layer.append('g').attr('class', `pin-label ${kind}`)
        .attr('data-x', pt[0]).attr('data-y', pt[1])
        .attr('transform', `translate(${pt[0]},${pt[1]}) scale(${1 / this.k})`)
        .append('text').attr('y', -30).attr('text-anchor', 'middle').text(label);
    }
    return g;
  }
  clearTempPin() { this.g.select('.pins').selectAll('.temp').remove(); }

  route(from, to) {
    const [x0, y0] = from, [x2, y2] = to;
    const mx = (x0 + x2) / 2, my = (y0 + y2) / 2;
    const d = Math.hypot(x2 - x0, y2 - y0);
    const x1 = mx, y1 = my - Math.min(160, d * 0.35);
    const path = this.g.select('.routes').append('path').attr('class', 'route');
    const lerp = (a, b, u) => a + (b - a) * u;
    const dur = 900, start = performance.now();
    const step = now => {
      const u = Math.min(1, (now - start) / dur);
      const e = 1 - Math.pow(1 - u, 3);
      const qx = lerp(x0, x1, e), qy = lerp(y0, y1, e);
      const px = lerp(qx, lerp(x1, x2, e), e), py = lerp(qy, lerp(y1, y2, e), e);
      path.attr('d', `M${x0},${y0}Q${qx},${qy} ${px},${py}`);
      if (u < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  // ── geometry helpers ──
  projected(id) { return this.projection(this.centers.get(id)); }
  distanceKm(a, b) { return d3.geoDistance(this.centers.get(a), this.centers.get(b)) * 6371; }
  bearing(a, b) {
    const [l1, p1] = this.centers.get(a).map(v => v * Math.PI / 180);
    const [l2, p2] = this.centers.get(b).map(v => v * Math.PI / 180);
    const y = Math.sin(l2 - l1) * Math.cos(p2);
    const x = Math.cos(p1) * Math.sin(p2) - Math.sin(p1) * Math.cos(p2) * Math.cos(l2 - l1);
    return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
  }

  reset(dur = 500) { this.svg.transition().duration(dur).call(this.zoom.transform, d3.zoomIdentity); }
  zoomTo(ids, { maxK = 6, dur = 900 } = {}) {
    const fs = ids.map(id => this.byId.get(id)).filter(Boolean);
    if (!fs.length) return;
    const [[x0, y0], [x1, y1]] = this.path.bounds({ type: 'FeatureCollection', features: fs });
    const pad = 60;
    const k = Math.max(1, Math.min(maxK, 0.9 / Math.max((x1 - x0 + pad) / this.W, (y1 - y0 + pad) / this.H)));
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    const t = d3.zoomIdentity.translate(this.W / 2, this.y0 + this.H / 2).scale(k).translate(-cx, -cy);
    this.svg.transition().duration(dur).call(this.zoom.transform, t);
  }
  mount(parent) { parent.appendChild(this.el); }
}
