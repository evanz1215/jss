import Matter from 'matter-js';
import { PHYSICS_CONFIG, getTowerDimensions, BONUS_TYPE_NAMES, getScaleFactor } from '../types/game';
import type { FloorInfo } from '../types/game';

const { Engine, World, Bodies, Body, Composite, Constraint, Events, Runner } = Matter;

export interface SceneConfig {
  width: number;
  height: number;
  isMobile: boolean;
}

export interface TowerPhysicsCallbacks {
  onFloorLanded: (floorIndex: number, success: boolean) => void;
  onFloorFailed: (floorIndex: number) => void;
  onShake: () => void;
}

interface FloorBody {
  body: Matter.Body;
  index: number;
  outcome: 'success' | 'failure' | null;
  floorInfo: FloorInfo;
}

export class TowerPhysics {
  private engine: Matter.Engine;
  private runner: Matter.Runner;
  private world: Matter.World;
  private callbacks: TowerPhysicsCallbacks;
  private config: SceneConfig;
  private xe: number;

  // Bodies
  private ground!: Matter.Body;
  private deadLine!: Matter.Body;
  private basisTower!: Matter.Body;
  private floors: FloorBody[] = [];
  private currentFloor: FloorBody | null = null;
  private constraintA: Matter.Constraint | null = null;
  private constraintB: Matter.Constraint | null = null;

  // Swing state
  private swingDirection = false;
  private swingAnimFrame: number | null = null;

  // Hanging state: true while floor is on rope (prevents collision handling)
  private isHanging = false;

  // Post-collision correction state
  private isCorrectingSuccess = false;
  private isCorrectingFailure = false;
  private failureDirection: 'left' | 'right' = 'right';
  private hasShaken = false;

  // Layout
  private readonly groundY: number;
  private readonly deadLineY: number;
  private readonly basisX: number;
  private readonly xStart: number;
  private readonly xEnd: number;
  private readonly towerWidth: number;
  private readonly towerHeight: number;

  constructor(config: SceneConfig, callbacks: TowerPhysicsCallbacks) {
    this.config = config;
    this.callbacks = callbacks;
    this.xe = getScaleFactor(config.isMobile);

    this.towerWidth = 140 * this.xe;
    this.towerHeight = 175 * this.xe;

    const { width, height, isMobile } = config;
    this.groundY = height - (isMobile ? 105 : 120);
    this.deadLineY = height - (isMobile ? 200 : 250);
    this.basisX = width / 2;

    if (isMobile) {
      const ratio = width / height;
      this.xStart = width / 2.5 + (ratio > 1 ? 50 * (ratio - 1) : 20 * (ratio - 1));
    } else {
      this.xStart = 450;
    }
    this.xEnd = width - this.xStart;

    this.engine = Engine.create({ gravity: { x: 0, y: PHYSICS_CONFIG.gravity, scale: 0.001 } });
    this.world = this.engine.world;
    this.runner = Runner.create();

    this.setupStaticBodies();
    this.setupCollisionEvents();
    this.setupBeforeUpdate();
  }

  private setupStaticBodies() {
    const { width } = this.config;
    const gH = PHYSICS_CONFIG.groundHeight;

    this.ground = Bodies.rectangle(width / 2, this.groundY, width * 1.5, gH, {
      isStatic: true,
      friction: 1,
      restitution: 0,
      label: 'ground',
    });

    this.deadLine = Bodies.rectangle(width / 2, this.deadLineY, width, gH, {
      isStatic: true,
      isSensor: true,
      label: 'deadLine',
    });

    this.basisTower = Bodies.rectangle(
      this.basisX,
      this.groundY - this.towerHeight / 2 - gH / 2,
      this.towerWidth,
      this.towerHeight,
      { isStatic: true, slop: 2, label: 'basis-tower' }
    );

    World.add(this.world, [this.ground, this.deadLine, this.basisTower]);
  }

  private setupCollisionEvents() {
    Events.on(this.engine, 'collisionStart', (event) => {
      for (const pair of event.pairs) {
        const { bodyA, bodyB } = pair;
        if (!this.currentFloor) continue;
        // Skip if already in correction mode
        if (this.isCorrectingSuccess || this.isCorrectingFailure) continue;

        const floorBody = this.currentFloor.body;
        if (bodyA !== floorBody && bodyB !== floorBody) continue;
        const other = bodyA === floorBody ? bodyB : bodyA;

        if (other.label === 'deadLine') {
          // DeadLine sensor = immediate failure
          if (!this.isCorrectingFailure) {
            this.currentFloor.outcome = 'failure';
            this.callbacks.onFloorFailed(this.currentFloor.index);
          }
          return;
        }

        if (other.label === 'ground' || other.label === 'basis-tower' || other.label === 'tower') {
          if (!this.isHanging) {
            this.handleFloorContact();
          }
        }
      }
    });
  }

  /** Per-frame physics update for gradual angle/position correction (doc 11) */
  private setupBeforeUpdate() {
    Events.on(this.engine, 'beforeUpdate', () => {
      if (!this.currentFloor) return;
      const body = this.currentFloor.body;

      // Success correction: gradual angle fix + horizontal push toward center
      if (this.isCorrectingSuccess) {
        // 10% angle correction per frame toward 0° (doc 11)
        const angle = body.angle;
        const correction = 0.1 * Math.abs(angle) * (angle > 0 ? -1 : 1);
        Body.setAngle(body, angle + correction);

        // Horizontal push toward tower center (basisX)
        const offset = this.basisX - body.position.x;
        const mobileRatio = this.config.isMobile ? 0.75 : 1;
        let vx: number;
        if (Math.abs(0.1 * offset) > 2.5) {
          vx = 3 * (offset > 0 ? 1 : -1) * mobileRatio; // capped speed 3
        } else {
          vx = 0.1 * offset; // 10% of offset
        }
        Body.setVelocity(body, { x: vx, y: body.velocity.y });

        // Check if angle is within tolerance → snap and lock
        const angleDeg = ((180 / Math.PI) * body.angle) % 360;
        if (angleDeg > -PHYSICS_CONFIG.angleToleranceDeg && angleDeg < PHYSICS_CONFIG.angleToleranceDeg) {
          // Snap position onto previous body/basis
          const prevBody = this.floors.length > 0
            ? this.floors[this.floors.length - 1].body
            : this.basisTower;
          const prevH = prevBody.bounds.max.y - prevBody.bounds.min.y;
          const bodyH = body.bounds.max.y - body.bounds.min.y;
          Body.setPosition(body, { x: body.position.x, y: prevBody.position.y - (prevH + bodyH) / 2 });
          Body.setAngle(body, 0);
          Body.setStatic(body, true);
          Body.setVelocity(body, { x: 0, y: 0 });

          this.currentFloor.outcome = 'success';
          this.isCorrectingSuccess = false;
          this.floors.push(this.currentFloor);

          if (!this.hasShaken) {
            this.hasShaken = true;
            this.callbacks.onShake();
          }
          this.callbacks.onFloorLanded(this.currentFloor.index, true);
          this.currentFloor = null;
        }
      }

      // Failure correction: push block off the tower (doc 11)
      if (this.isCorrectingFailure) {
        body.friction = 0;

        // Track initial velocity direction
        if (body.velocity.x > 0) this.failureDirection = 'right';
        else if (body.velocity.x < 0) this.failureDirection = 'left';

        const dirSign = this.failureDirection === 'right' ? 1 : -1;
        const gap = Math.abs(body.position.x - this.basisX);
        const halfWidth = this.towerWidth / 2;

        let vx: number;
        if (gap > halfWidth) {
          // Already past center - slow down slightly
          vx = 2 / (gap / halfWidth) * dirSign;
        } else {
          // Still on tower - push off
          const offset = this.basisX - body.position.x;
          vx = offset / 100 + 4 * dirSign;
        }
        Body.setVelocity(body, { x: vx, y: body.velocity.y });
      }
    });
  }

  private handleFloorContact() {
    if (!this.currentFloor) return;
    if (this.isCorrectingSuccess || this.isCorrectingFailure) return;

    const body = this.currentFloor.body;

    // Outcome is pre-determined by server (doc 08, 11)
    // The FloorBody.outcome was set to null when created; the floorData has the actual outcome.
    // We use the floorInfo to check: if the createHangingFloor was called with a 'failure' outcome,
    // the body._serverOutcome will tell us.
    const serverOutcome = (body as any)._serverOutcome as 'success' | 'failure' | null;

    if (serverOutcome === 'failure') {
      // Start failure correction (push off tower)
      this.isCorrectingFailure = true;
      body.friction = 0;
      this.failureDirection = body.velocity.x >= 0 ? 'right' : 'left';
      this.callbacks.onFloorLanded(this.currentFloor.index, false);
    } else {
      // Start success correction (gradual angle fix)
      this.isCorrectingSuccess = true;
      this.hasShaken = false;
      // Shake immediately on first contact
      this.hasShaken = true;
      this.callbacks.onShake();
    }
  }

  /** Get dimensions for a given floor type/bonus */
  private getFloorDimensions(floorInfo: FloorInfo) {
    const dims = getTowerDimensions(this.xe);
    if (floorInfo.bonusType != null && floorInfo.bonusType <= 2) {
      return dims[BONUS_TYPE_NAMES[floorInfo.bonusType]];
    }
    return dims[`tower${floorInfo.floorType}`] || dims.tower1;
  }

  /** Create a hanging floor block */
  createHangingFloor(floorIndex: number, floorInfo: FloorInfo, outcome: 'success' | 'failure' | null) {
    this.stopSwing();
    this.isCorrectingSuccess = false;
    this.isCorrectingFailure = false;

    // Clean up any existing hanging floor (e.g. idle demo)
    if (this.currentFloor) {
      World.remove(this.world, this.currentFloor.body);
      this.currentFloor = null;
    }
    if (this.constraintA) { World.remove(this.world, this.constraintA); this.constraintA = null; }
    if (this.constraintB) { World.remove(this.world, this.constraintB); this.constraintB = null; }

    const yStart = -200 * this.xe;
    const startX = this.basisX;

    // Use uniform physics body size (140×175) regardless of sprite type (doc 2.26)
    const bodyW = this.towerWidth;
    const bodyH = this.towerHeight;

    const body = Bodies.rectangle(startX, yStart, bodyW, bodyH, {
      friction: PHYSICS_CONFIG.towerFriction,
      restitution: PHYSICS_CONFIG.towerRestitution,
      frictionAir: PHYSICS_CONFIG.towerFrictionAir,
      label: 'tower',
    });

    // Store server-determined outcome on body for collision handler
    (body as any)._serverOutcome = outcome;

    this.currentFloor = { body, index: floorIndex, outcome: null, floorInfo };
    this.isHanging = true; // Prevent collision handling while on rope

    // Dual rope constraints (V-shape: left-top and right-top to same world anchor)
    const pointBY = yStart - 35 * this.xe;
    this.constraintA = Constraint.create({
      bodyA: body,
      stiffness: PHYSICS_CONFIG.constraintStiffness,
      pointA: { x: -bodyW / 2, y: -bodyH / 2 },
      pointB: { x: startX, y: pointBY },
    });
    this.constraintB = Constraint.create({
      bodyA: body,
      stiffness: PHYSICS_CONFIG.constraintStiffness,
      pointA: { x: bodyW / 2, y: -bodyH / 2 },
      pointB: { x: startX, y: pointBY },
    });

    // Mobile: explicit rope length; Desktop: auto-calculated from initial positions
    if (this.config.isMobile) {
      this.constraintA.length = PHYSICS_CONFIG.mobileRopeLength;
      this.constraintB.length = PHYSICS_CONFIG.mobileRopeLength;
    }

    World.add(this.world, [body, this.constraintA, this.constraintB]);

    // Start rope drop animation then swing
    this.animateRopeDrop(pointBY, () => {
      this.startSwing();
    });
  }

  private ropeReadyFired = false;
  private onRopeReady: (() => void) | null = null;

  private animateRopeDrop(startY: number, onComplete: () => void) {
    // Original: swayingTower.y = 50 * xe (hook anchor rests near top of screen)
    const targetY = 50 * this.xe;
    const duration = PHYSICS_CONFIG.dropDuration;
    const startTime = performance.now();
    this.ropeReadyFired = false;

    const animate = () => {
      const elapsed = performance.now() - startTime;
      const t = Math.min(elapsed / duration, 1);
      // Quadratic InOut easing: t < 0.5 ? 2*t*t : -1 + (4-2t)*t
      const eased = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
      const y = startY + (targetY - startY) * eased;

      if (this.constraintA) this.constraintA.pointB.y = y;
      if (this.constraintB) this.constraintB.pointB.y = y;

      // Fire ready callback at 50% progress (user can click build again)
      if (!this.ropeReadyFired && t >= 0.5) {
        this.ropeReadyFired = true;
        this.onRopeReady?.();
      }

      if (t < 1) {
        requestAnimationFrame(animate);
      } else {
        onComplete();
      }
    };
    requestAnimationFrame(animate);
  }

  private startSwing() {
    const swingTime = this.config.isMobile
      ? PHYSICS_CONFIG.swingTimeMobile
      : PHYSICS_CONFIG.swingTimeDesktop;
    // Random initial direction (doc 10)
    this.swingDirection = Math.random() < 0.5;

    const doSwing = () => {
      const targetX = this.swingDirection ? this.xStart : this.xEnd;
      this.swingDirection = !this.swingDirection;
      const startTime = performance.now();
      const startXA = this.constraintA?.pointB.x ?? this.basisX;
      const startYA = this.constraintA?.pointB.y ?? 50 * this.xe;
      const bounceAmount = PHYSICS_CONFIG.swingVerticalBounce * this.xe;

      const animate = () => {
        if (!this.constraintA || !this.constraintB) return;
        const elapsed = performance.now() - startTime;
        const t = Math.min(elapsed / swingTime, 1);
        // Quadratic InOut easing
        const eased = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
        const x = startXA + (targetX - startXA) * eased;

        this.constraintA.pointB.x = x;
        this.constraintB.pointB.x = x;

        // Vertical bounce: [anchorY + bounce, anchorY] (doc 10)
        const yBounce = startYA + bounceAmount * Math.sin(t * Math.PI);
        this.constraintA.pointB.y = yBounce;
        this.constraintB.pointB.y = yBounce;

        if (t < 1 && this.currentFloor) {
          this.swingAnimFrame = requestAnimationFrame(animate);
        } else if (this.currentFloor) {
          doSwing();
        }
      };
      this.swingAnimFrame = requestAnimationFrame(animate);
    };
    doSwing();
  }

  private stopSwing() {
    if (this.swingAnimFrame) {
      cancelAnimationFrame(this.swingAnimFrame);
      this.swingAnimFrame = null;
    }
  }

  /** Drop current floor (cut the rope) */
  dropFloor() {
    if (!this.currentFloor) return;
    this.stopSwing();
    this.isHanging = false; // Allow collision handling after rope cut

    if (this.constraintA) World.remove(this.world, this.constraintA);
    if (this.constraintB) World.remove(this.world, this.constraintB);
    this.constraintA = null;
    this.constraintB = null;
  }

  /** Start physics simulation */
  start() {
    Runner.run(this.runner, this.engine);
  }

  /** Update per frame (call from render loop) */
  update() {
    // Engine is already running via Runner
  }

  /** Get all floor bodies for rendering */
  getFloors(): FloorBody[] {
    return [...this.floors, ...(this.currentFloor ? [this.currentFloor] : [])];
  }

  getBasisTower() {
    return this.basisTower;
  }

  getGround() {
    return this.ground;
  }

  /** Set callback for when rope drop reaches 50% (safe to allow next build click) */
  setOnRopeReady(cb: (() => void) | null) {
    this.onRopeReady = cb;
  }

  /** Reset all floors */
  reset() {
    this.stopSwing();
    this.isHanging = false;
    this.isCorrectingSuccess = false;
    this.isCorrectingFailure = false;
    for (const f of this.floors) World.remove(this.world, f.body);
    if (this.currentFloor) World.remove(this.world, this.currentFloor.body);
    if (this.constraintA) World.remove(this.world, this.constraintA);
    if (this.constraintB) World.remove(this.world, this.constraintB);
    this.floors = [];
    this.currentFloor = null;
    this.constraintA = null;
    this.constraintB = null;
    // Undo accumulated physics translation
    this.translateWorld(0);
  }

  /** Stop and cleanup */
  destroy() {
    this.stopSwing();
    Runner.stop(this.runner);
    World.clear(this.world, false);
    Engine.clear(this.engine);
  }

  getFloorCount() {
    return this.floors.length;
  }

  /** Translate entire physics world by absolute Y offset (for camera scroll) */
  private totalTranslateY = 0;

  translateWorld(absoluteY: number) {
    const dy = absoluteY - this.totalTranslateY;
    if (Math.abs(dy) > 0.01) {
      Composite.translate(this.engine.world, { x: 0, y: dy });
      this.totalTranslateY = absoluteY;
    }
  }

  translateWorldComplete() {
    // No-op: totalTranslateY stays accurate for next scroll
  }

  getEngine() { return this.engine; }

  /** Create an idle demo floor that swings continuously (for START state) */
  createIdleFloor() {
    this.stopSwing();
    this.isCorrectingSuccess = false;
    this.isCorrectingFailure = false;
    if (this.currentFloor) {
      World.remove(this.world, this.currentFloor.body);
      this.currentFloor = null;
    }
    if (this.constraintA) World.remove(this.world, this.constraintA);
    if (this.constraintB) World.remove(this.world, this.constraintB);
    this.constraintA = null;
    this.constraintB = null;

    const floorInfo = { odd: 1.32, floorType: 1, bonusType: null };
    // Same hook Y as game floors after rope drop: 50 * xe
    const hookY = 50 * this.xe;
    const startX = this.basisX;
    // Use uniform physics body size
    const bodyW = this.towerWidth;
    const bodyH = this.towerHeight;
    // Floor body positioned below the hook
    const bodyY = hookY + bodyH;

    const body = Bodies.rectangle(startX, bodyY, bodyW, bodyH, {
      friction: PHYSICS_CONFIG.towerFriction,
      restitution: PHYSICS_CONFIG.towerRestitution,
      frictionAir: PHYSICS_CONFIG.towerFrictionAir,
      label: 'tower',
    });

    this.currentFloor = { body, index: -1, outcome: null, floorInfo };

    this.constraintA = Constraint.create({
      bodyA: body,
      stiffness: PHYSICS_CONFIG.constraintStiffness,
      pointA: { x: -bodyW / 2, y: -bodyH / 2 },
      pointB: { x: startX, y: hookY },
    });
    this.constraintB = Constraint.create({
      bodyA: body,
      stiffness: PHYSICS_CONFIG.constraintStiffness,
      pointA: { x: bodyW / 2, y: -bodyH / 2 },
      pointB: { x: startX, y: hookY },
    });

    if (this.config.isMobile) {
      this.constraintA.length = PHYSICS_CONFIG.mobileRopeLength;
      this.constraintB.length = PHYSICS_CONFIG.mobileRopeLength;
    }

    World.add(this.world, [body, this.constraintA, this.constraintB]);
    this.startSwing();
  }

  /** Remove the idle demo floor */
  removeIdleFloor() {
    if (this.currentFloor && this.currentFloor.index === -1) {
      this.stopSwing();
      World.remove(this.world, this.currentFloor.body);
      if (this.constraintA) World.remove(this.world, this.constraintA);
      if (this.constraintB) World.remove(this.world, this.constraintB);
      this.currentFloor = null;
      this.constraintA = null;
      this.constraintB = null;
    }
  }

  /** Get constraint anchor point (hook position) for rendering */
  getHookPosition(): { x: number; y: number } | null {
    if (!this.constraintA) return null;
    return { x: this.constraintA.pointB.x, y: this.constraintA.pointB.y };
  }

  /** Get current floor body for rendering */
  getCurrentFloor(): FloorBody | null {
    return this.currentFloor;
  }

  /** Get constraint pair for cable rendering */
  getConstraints(): { a: Matter.Constraint; b: Matter.Constraint } | null {
    if (!this.constraintA || !this.constraintB) return null;
    return { a: this.constraintA, b: this.constraintB };
  }

  getGroundY() { return this.groundY; }
  getBasisX() { return this.basisX; }
  getXe() { return this.xe; }
}
