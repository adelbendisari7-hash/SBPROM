/*
  Ressort « à la Apple » : on règle l'amortissement (dampingRatio) et la réponse (response, en s),
  pas la masse/raideur. Le ressort part toujours de la valeur affichée et de la vitesse en cours :
  il est interruptible et peut être re-ciblé sans « mur de briques ».

  dampingRatio 1   = amorti critique, aucun rebond (défaut de l'interface)
  dampingRatio 0.8 = léger rebond, réservé aux gestes qui ont de l'élan (lancer, balayage)
*/

export type SpringConfig = { dampingRatio?: number; response?: number };

const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export class SpringValue {
  value: number;
  velocity = 0;
  private target: number;
  private stiffness = 0;
  private damping = 0;
  private raf = 0;
  private last = 0;
  private listeners = new Set<(v: number) => void>();
  private onRest?: () => void;

  constructor(
    initial: number,
    /** Écart sous lequel on considère le ressort au repos (px pour une position, 0.001 pour une opacité). */
    private precision = 0.1,
  ) {
    this.value = initial;
    this.target = initial;
  }

  onChange(fn: (v: number) => void) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  get isAnimating() {
    return this.raf !== 0;
  }

  /** Suivi 1:1 (pendant un glisser) : fixe la valeur et arrête toute animation. */
  set(v: number) {
    this.stop();
    this.value = v;
    this.target = v;
    this.emit();
  }

  /**
   * Décale la valeur sans toucher à la vitesse ni émettre (changement de repère :
   * même position à l'écran, nouvelle référence).
   */
  shift(delta: number) {
    this.value += delta;
  }

  /** Fige le ressort là où il est à l'écran (interruption par l'utilisateur). */
  stop() {
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = 0;
  }

  /**
   * Anime vers `target` depuis la valeur et la vitesse actuelles.
   * `velocity` (unités/s) remplace la vitesse courante : c'est le passage de relais du doigt.
   */
  to(target: number, cfg: SpringConfig & { velocity?: number } = {}, onRest?: () => void) {
    const { dampingRatio = 1, response = 0.4 } = cfg;
    this.target = target;
    this.onRest = onRest;
    if (cfg.velocity !== undefined) this.velocity = cfg.velocity;

    if (reducedMotion()) {
      this.set(target);
      onRest?.();
      return;
    }

    // Conversion Apple → physique (masse = 1)
    this.stiffness = Math.pow((2 * Math.PI) / response, 2);
    this.damping = (4 * Math.PI * dampingRatio) / response;

    if (!this.raf) {
      this.last = performance.now();
      this.raf = requestAnimationFrame(this.tick);
    }
  }

  private tick = (now: number) => {
    // Pas de temps borné (onglet en arrière-plan) et sous-pas fixes pour la stabilité.
    let dt = Math.min((now - this.last) / 1000, 1 / 30);
    this.last = now;
    const step = 1 / 240;
    while (dt > 0) {
      const h = Math.min(step, dt);
      const accel = -this.stiffness * (this.value - this.target) - this.damping * this.velocity;
      this.velocity += accel * h;
      this.value += this.velocity * h;
      dt -= h;
    }

    const atRest =
      Math.abs(this.value - this.target) < this.precision && Math.abs(this.velocity) < this.precision * 10;
    if (atRest) {
      this.value = this.target;
      this.velocity = 0;
      this.raf = 0;
      this.emit();
      const cb = this.onRest;
      this.onRest = undefined;
      cb?.();
      return;
    }
    this.emit();
    this.raf = requestAnimationFrame(this.tick);
  };

  private emit() {
    for (const fn of this.listeners) fn(this.value);
  }
}

/* ───────────── Outils de geste ───────────── */

/** Historique court des positions pour estimer la vitesse au lâcher (px/s). */
export class VelocityTracker {
  private samples: { t: number; x: number; y: number }[] = [];

  reset() {
    this.samples = [];
  }

  add(x: number, y: number, t = performance.now()) {
    this.samples.push({ t, x, y });
    // On garde ~100 ms d'historique.
    while (this.samples.length > 2 && t - this.samples[0].t > 100) this.samples.shift();
  }

  velocity() {
    const s = this.samples;
    if (s.length < 2) return { x: 0, y: 0 };
    const a = s[0];
    const b = s[s.length - 1];
    const dt = (b.t - a.t) / 1000;
    if (dt <= 0) return { x: 0, y: 0 };
    return { x: (b.x - a.x) / dt, y: (b.y - a.y) / dt };
  }
}

/** Projection de l'élan (fonction de l'échantillon Apple « Designing Fluid Interfaces »). */
export function project(velocity: number, decelerationRate = 0.998) {
  return ((velocity / 1000) * decelerationRate) / (1 - decelerationRate);
}

/** Élastique en butée : plus on dépasse, moins l'élément suit. */
export function rubberband(overshoot: number, dimension: number, constant = 0.55) {
  const sign = Math.sign(overshoot);
  const o = Math.abs(overshoot);
  return (sign * (o * dimension * constant)) / (dimension + constant * o);
}
