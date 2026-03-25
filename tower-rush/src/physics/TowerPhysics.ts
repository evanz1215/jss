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
  private isDropping = false;

  // Layout
  private readonly groundY: number;
  private readonly deadLineY: number;
  private readonly basisX: number;
  private readonly xStart: number;
  private readonly xEnd: number;
  private readonly hookY = -95;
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
        if (!this.currentFloor || this.currentFloor.outcome !== null) continue;

        const floorBody = this.currentFloor.body;
        if (bodyA !== floorBody && bodyB !== floorBody) continue;
        const other = bodyA === floorBody ? bodyB : bodyA;

        if (other.label === 'deadLine') {
          this.currentFloor.outcome = 'failure';
          this.callbacks.onFloorFailed(this.currentFloor.index);
          return;
        }

        if (other.label === 'ground' || other.label === 'basis-tower' || other.label === 'tower') {
          this.handleFloorContact();
        }
      }
    });
  }

  private handleFloorContact() {
    if (!this.currentFloor || this.currentFloor.outcome !== null) return;

    const body = this.currentFloor.body;
    const angleDeg = ((180 / Math.PI) * body.angle) % 360;

    if (angleDeg > -PHYSICS_CONFIG.angleToleranceDeg && angleDeg < PHYSICS_CONFIG.angleToleranceDeg) {
      // Success - snap to position
      this.currentFloor.outcome = 'success';
      Body.setStatic(body, true);
      Body.setAngle(body, 0);
      Body.setVelocity(body, { x: 0, y: 0 });

      this.floors.push(this.currentFloor);
      this.callbacks.onShake();
      this.callbacks.onFloorLanded(this.currentFloor.index, true);
      this.currentFloor = null;
    } else {
      // Failure - bad angle
      this.currentFloor.outcome = 'failure';
      this.callbacks.onFloorLanded(this.currentFloor.index, false);
      this.currentFloor = null;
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

    // Clean up any existing hanging floor (e.g. idle demo)
    if (this.currentFloor) {
      World.remove(this.world, this.currentFloor.body);
      this.currentFloor = null;
    }
    if (this.constraintA) { World.remove(this.world, this.constraintA); this.constraintA = null; }
    if (this.constraintB) { World.remove(this.world, this.constraintB); this.constraintB = null; }

    const dim = this.getFloorDimensions(floorInfo);
    const stackHeight = this.floors.length * 40;
    const yStart = -200 * this.xe;
    const startX = this.basisX;

    const body = Bodies.rectangle(startX, yStart, dim.width, dim.height, {
      friction: PHYSICS_CONFIG.towerFriction,
      restitution: PHYSICS_CONFIG.towerRestitution,
      frictionAir: PHYSICS_CONFIG.towerFrictionAir,
      label: 'tower',
    });

    this.currentFloor = { body, index: floorIndex, outcome: null, floorInfo };

    // Dual rope constraints
    const pointBY = yStart - 35 * this.xe;
    this.constraintA = Constraint.create({
      bodyA: body,
      stiffness: PHYSICS_CONFIG.constraintStiffness,
      pointA: { x: -dim.width / 2, y: -dim.height / 2 },
      pointB: { x: startX, y: pointBY },
    });
    this.constraintB = Constraint.create({
      bodyA: body,
      stiffness: PHYSICS_CONFIG.constraintStiffness,
      pointA: { x: dim.width / 2, y: -dim.height / 2 },
      pointB: { x: startX, y: pointBY },
    });

    if (this.config.isMobile) {
      this.constraintA.length = PHYSICS_CONFIG.mobileRopeLength;
      this.constraintB.length = PHYSICS_CONFIG.mobileRopeLength;
    }

    World.add(this.world, [body, this.constraintA, this.constraintB]);

    // Start rope drop animation then swing
    this.animateRopeDrop(stackHeight, pointBY, () => {
      if (outcome === 'failure') {
        // Server says this floor will fail, let physics play out
        return;
      }
      this.startSwing();
    });
  }

  private animateRopeDrop(_stackHeight: number, startY: number, onComplete: () => void) {
    // Original: swayingTower.y = 50 * xe (hook anchor rests near top of screen)
    const targetY = 50 * this.xe;
    const duration = PHYSICS_CONFIG.dropDuration;
    const startTime = performance.now();

    const animate = () => {
      const elapsed = performance.now() - startTime;
      const t = Math.min(elapsed / duration, 1);
      // Quadratic InOut easing
      const eased = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
      const y = startY + (targetY - startY) * eased;

      if (this.constraintA) this.constraintA.pointB.y = y;
      if (this.constraintB) this.constraintB.pointB.y = y;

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

    const doSwing = () => {
      const targetX = this.swingDirection ? this.xStart : this.xEnd;
      this.swingDirection = !this.swingDirection;
      const startTime = performance.now();
      const startXA = this.constraintA?.pointB.x ?? this.basisX;

      const animate = () => {
        if (!this.constraintA || !this.constraintB) return;
        const elapsed = performance.now() - startTime;
        const t = Math.min(elapsed / swingTime, 1);
        const eased = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
        const x = startXA + (targetX - startXA) * eased;

        this.constraintA.pointB.x = x;
        this.constraintB.pointB.x = x;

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
    this.isDropping = true;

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

  /** Reset all floors */
  reset() {
    this.stopSwing();
    for (const f of this.floors) World.remove(this.world, f.body);
    if (this.currentFloor) World.remove(this.world, this.currentFloor.body);
    if (this.constraintA) World.remove(this.world, this.constraintA);
    if (this.constraintB) World.remove(this.world, this.constraintB);
    this.floors = [];
    this.currentFloor = null;
    this.constraintA = null;
    this.constraintB = null;
    this.isDropping = false;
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

  /** Translate entire physics world by delta Y (for camera scroll) */
  private translateOffset = { x: 0, y: 0 };

  translateWorld(deltaY: number) {
    const dy = deltaY - this.translateOffset.y;
    Composite.translate(this.engine.world, { x: 0, y: dy });
    this.translateOffset.y = deltaY;
  }

  translateWorldComplete() {
    this.translateOffset = { x: 0, y: 0 };
  }

  getEngine() { return this.engine; }

  /** Create an idle demo floor that swings continuously (for START state) */
  createIdleFloor() {
    this.stopSwing();
    if (this.currentFloor) {
      World.remove(this.world, this.currentFloor.body);
      this.currentFloor = null;
    }
    if (this.constraintA) World.remove(this.world, this.constraintA);
    if (this.constraintB) World.remove(this.world, this.constraintB);
    this.constraintA = null;
    this.constraintB = null;

    const floorInfo = { odd: 1.32, floorType: 1, bonusType: null };
    const dim = this.getFloorDimensions(floorInfo);
    // Same hook Y as game floors after rope drop: 50 * xe
    const hookY = 50 * this.xe;
    const startX = this.basisX;
    // Floor body positioned below the hook
    const bodyY = hookY + dim.height;

    const body = Bodies.rectangle(startX, bodyY, dim.width, dim.height, {
      friction: PHYSICS_CONFIG.towerFriction,
      restitution: PHYSICS_CONFIG.towerRestitution,
      frictionAir: PHYSICS_CONFIG.towerFrictionAir,
      label: 'tower',
    });

    this.currentFloor = { body, index: -1, outcome: null, floorInfo };

    this.constraintA = Constraint.create({
      bodyA: body,
      stiffness: PHYSICS_CONFIG.constraintStiffness,
      pointA: { x: -dim.width / 2, y: -dim.height / 2 },
      pointB: { x: startX, y: hookY },
    });
    this.constraintB = Constraint.create({
      bodyA: body,
      stiffness: PHYSICS_CONFIG.constraintStiffness,
      pointA: { x: dim.width / 2, y: -dim.height / 2 },
      pointB: { x: startX, y: hookY },
    });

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
