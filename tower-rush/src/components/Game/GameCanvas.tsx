import { useRef, useEffect, useCallback } from 'react';
import styled from 'styled-components';
import {
  Application, Assets, Spritesheet, Sprite, Container, Graphics,
} from 'pixi.js';
import { TowerPhysics } from '../../physics/TowerPhysics';
import { useAppSelector, useAppDispatch } from '../../hooks/useAppStore';
import { setIsReadyThrowFloor, setGameStatus, cleanData } from '../../store/gameSlice';
import { soundService } from '../../services/soundService';
import { ANIM } from '../../types/game';

const CanvasWrapper = styled.div`
  height: 100%;
  width: 100%;
  padding: 0;
  position: relative;

  canvas {
    position: absolute;
    top: 0;
    width: 100% !important;
    height: 100% !important;
  }
`;

// --- Constants matching original ---
const SCENE_WIDTH = 1080;
const SCENE_HEIGHT = 810;
const SCENE_FULL_HEIGHT = 3374; // A = 3374 in original
const XE = 1; // desktop scale factor

// Sprite atlas frame → floorType mapping
const TOWER_FRAME: Record<number, string> = {
  1: 'tower-1', 2: 'tower-2', 3: 'tower-3', 4: 'tower-4', 5: 'tower-5',
};
const BONUS_FRAME: Record<number, string> = {
  0: 'tower-1', // frozen uses regular + tint
  1: 'bonus-temple',
  2: 'bonus-triple',
};

// Uniform tower body dimensions (must match TowerPhysics: 140×175 * xe)
const TOWER_BODY_W = 140;
const TOWER_BODY_H = 175;

export default function GameCanvas() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const physicsRef = useRef<TowerPhysics | null>(null);
  const appRef = useRef<Application | null>(null);
  const sheetRef = useRef<Spritesheet | null>(null);
  const floorSpritesRef = useRef<Map<number, Container>>(new Map());
  const hookSpriteRef = useRef<Sprite | null>(null);
  const cableSpriteRef = useRef<Sprite | null>(null);
  const bgBackRef = useRef<Sprite | null>(null);
  const cloudsContainerRef = useRef<Container | null>(null);
  const sunSpriteRef = useRef<Sprite | null>(null);
  const sceneMainRef = useRef<Container | null>(null);
  const towerCompRef = useRef<Container | null>(null);
  const bgContainerRef = useRef<Container | null>(null);

  const dispatch = useAppDispatch();
  const gameStatus = useAppSelector((s) => s.game.gameInfo.status);
  const floorData = useAppSelector((s) => s.game.gameInfo.floorData);
  const prevFloorCountRef = useRef(0);
  const scrollAnimRef = useRef<number | null>(null);
  const cameraYRef = useRef(0); // accumulated camera scroll offset

  // Camera scroll (doc 14, 19b §2.23):
  // Translate physics world (moves all bodies down so new floors have room to drop).
  // Sprites sync from physics positions inside towerComposition — do NOT also move that container
  // (that would double the offset). Background and clouds move for parallax only.
  const scrollScene = useCallback((scrollAmount: number, toDown: boolean) => {
    const bgContainer = bgContainerRef.current;
    const clouds = cloudsContainerRef.current;
    const physics = physicsRef.current;
    if (!bgContainer || !clouds) return;

    if (scrollAnimRef.current) {
      cancelAnimationFrame(scrollAnimRef.current);
      scrollAnimRef.current = null;
    }

    const duration = toDown ? 2000 : 500;
    const startTime = performance.now();

    const fromOffset = cameraYRef.current;
    const toOffset = toDown ? 0 : fromOffset + scrollAmount;

    const animate = () => {
      const elapsed = performance.now() - startTime;
      const t = Math.min(elapsed / duration, 1);
      // Cubic InOut easing
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

      const currentOffset = fromOffset + (toOffset - fromOffset) * eased;

      // Translate physics world — bodies move down, keeping stack top near a constant Y
      if (physics) {
        physics.translateWorld(currentOffset);
      }

      // Parallax: background at 100%, clouds at 25% (doc 14)
      bgContainer.position.y = currentOffset;
      clouds.position.y = currentOffset * 0.25;

      if (t < 1) {
        scrollAnimRef.current = requestAnimationFrame(animate);
      } else {
        cameraYRef.current = toOffset;
        scrollAnimRef.current = null;
      }
    };
    scrollAnimRef.current = requestAnimationFrame(animate);
  }, []);

  const scheduleCleanup = useCallback(() => {
    setTimeout(() => {
      dispatch(cleanData());
    }, ANIM.finishCleanDelay);
  }, [dispatch]);

  const handleFloorLanded = useCallback(
    (_floorIndex: number, success: boolean) => {
      if (!success) {
        dispatch(setGameStatus('FINISH'));
        scheduleCleanup();
      } else {
        dispatch(setIsReadyThrowFloor(true));
        // Scroll scene up by full floor height per doc 14
        scrollScene(TOWER_BODY_H * XE, false);
      }
    },
    [dispatch, scrollScene, scheduleCleanup]
  );

  const handleFloorFailed = useCallback(
    (_floorIndex: number) => {
      soundService.play('floorFail');
      dispatch(setGameStatus('FINISH'));
      scheduleCleanup();
    },
    [dispatch, scheduleCleanup]
  );

  const handleShake = useCallback(() => {
    // Shake the scene container (CSS transform: [3px, -3px, 2px, -2px, 0] every 30ms per doc)
    const scene = sceneMainRef.current;
    if (!scene) return;
    const origX = scene.position.x;
    const origY = scene.position.y;
    const values = [3, -3, 2, -2, 0];
    values.forEach((v, i) => {
      setTimeout(() => {
        scene.position.set(origX + v, origY + v);
      }, i * 30);
    });
  }, []);

  // Initialize PixiJS + Physics
  useEffect(() => {
    let destroyed = false;

    const init = async () => {
      const app = new Application();
      await app.init({
        width: SCENE_WIDTH,
        height: SCENE_HEIGHT,
        backgroundAlpha: 0,
        antialias: true,
        resolution: 2,
        autoDensity: true,
      });
      if (destroyed) { app.destroy(); return; }
      appRef.current = app;

      if (wrapperRef.current) {
        wrapperRef.current.appendChild(app.canvas as HTMLCanvasElement);
      }

      // Load sprite sheet
      const atlasData = await fetch('/images/towerrush/global/beforeLoad/global.json').then(r => r.json());
      const atlasTexture = await Assets.load('/images/towerrush/global/beforeLoad/global.webp');
      const sheet = new Spritesheet(atlasTexture, atlasData);
      await sheet.parse();
      sheetRef.current = sheet;

      // Load background images
      const [bgBackTex, bgFrontTex, basisTex] = await Promise.all([
        Assets.load('/images/towerrush/desktop/background-back.webp'),
        Assets.load('/images/towerrush/desktop/background-front.webp'),
        Assets.load('/images/towerrush/desktop/basis-tower.webp'),
      ]);
      if (destroyed) return;

      // ========= BUILD SCENE GRAPH (matching original hierarchy) =========

      // scene-container (root)
      const sceneContainer = new Container();
      sceneContainer.label = 'scene-container';
      sceneContainer.sortableChildren = true;
      app.stage.addChild(sceneContainer);

      // scene-main-container (centered via pivot)
      const sceneMain = new Container();
      sceneMain.label = 'scene-main-container';
      sceneMain.pivot.set(SCENE_WIDTH / 2, SCENE_HEIGHT / 2);
      sceneMain.position.set(SCENE_WIDTH / 2, SCENE_HEIGHT / 2);
      sceneContainer.addChild(sceneMain);
      sceneMainRef.current = sceneMain;

      // --- background-container (zIndex=1) ---
      const bgContainer = new Container();
      bgContainer.label = 'background-container';
      bgContainer.zIndex = 1;
      sceneMain.addChild(bgContainer);
      bgContainerRef.current = bgContainer;

      // background-back: full tall scene
      const bgBack = new Sprite(bgBackTex);
      bgBack.label = 'background-back';
      bgBack.width = SCENE_WIDTH + 10;
      bgBack.height = SCENE_FULL_HEIGHT;
      bgBack.position.set(-5, SCENE_HEIGHT - SCENE_FULL_HEIGHT); // show bottom portion initially
      bgContainer.addChild(bgBack);
      bgBackRef.current = bgBack;

      // background-front-container (at bottom of tall scene area, relative to view)
      const bgFrontContainer = new Container();
      bgFrontContainer.label = 'background-front-container';
      bgFrontContainer.position.set(0, SCENE_HEIGHT); // bottom of visible area
      bgContainer.addChild(bgFrontContainer);

      // sun (inside front-container, above the front bg)
      if (sheet.textures['sun']) {
        const sun = new Sprite(sheet.textures['sun']);
        sun.label = 'background-sun';
        sun.anchor.set(0.5, 0.5);
        sun.scale.set(0.5);
        sun.x = SCENE_WIDTH / 2;
        sun.y = -sun.height / 1.45;
        bgFrontContainer.addChild(sun);
        sunSpriteRef.current = sun;
      }

      // shine (behind sun)
      if (sheet.textures['shine']) {
        const shine = new Sprite(sheet.textures['shine']);
        shine.label = 'shine';
        shine.anchor.set(0.5);
        shine.scale.set(0.8);
        shine.x = SCENE_WIDTH / 2;
        shine.y = -sheet.textures['sun']!.height * 0.5 / 1.45;
        shine.alpha = 0.35;
        bgFrontContainer.addChild(shine);
      }

      // background-front (landscape/city)
      const bgFront = new Sprite(bgFrontTex);
      bgFront.label = 'background-front';
      bgFront.anchor.set(0, 1);
      bgFront.width = SCENE_WIDTH + 10;
      bgFront.scale.y = bgFront.scale.x; // uniform scale
      bgFront.position.set(-5, 4);
      bgFrontContainer.addChild(bgFront);

      // basis-tower sprite
      const basis = new Sprite(basisTex);
      basis.label = 'basis-tower';
      basis.anchor.set(0.5);
      basis.width = 344;
      basis.height = 211;
      basis.x = SCENE_WIDTH / 2;
      basis.y = SCENE_HEIGHT - 230; // 3374 - 230 mapped to view coords
      bgContainer.addChild(basis);

      // --- clouds-container (zIndex=1) ---
      const cloudsContainer = new Container();
      cloudsContainer.label = 'clouds-container';
      cloudsContainer.zIndex = 1;
      sceneMain.addChild(cloudsContainer);
      cloudsContainerRef.current = cloudsContainer;

      const cloudConfigs = [
        { key: 'cloud-1', x: 100, y: -50, scale: 0.4, speed: 0.15 },
        { key: 'cloud-2', x: 600, y: 20, scale: 0.35, speed: -0.1 },
        { key: 'cloud-1', x: 900, y: -30, scale: 0.3, speed: 0.12 },
      ];
      for (const cfg of cloudConfigs) {
        if (sheet.textures[cfg.key]) {
          const cloud = new Sprite(sheet.textures[cfg.key]);
          cloud.anchor.set(0.5);
          cloud.scale.set(cfg.scale);
          cloud.position.set(cfg.x, cfg.y);
          cloud.alpha = 0.6;
          (cloud as any)._speed = cfg.speed;
          cloudsContainer.addChild(cloud);
        }
      }

      // --- tower-composition-container (zIndex=1) ---
      const towerComposition = new Container();
      towerComposition.label = 'tower-composition-container';
      towerComposition.zIndex = 1;
      sceneMain.addChild(towerComposition);
      towerCompRef.current = towerComposition;

      // Hook sprite (tracks constraintA.pointB)
      if (sheet.textures['hook']) {
        const hook = new Sprite(sheet.textures['hook']);
        hook.label = 'tower-constraint-hook';
        hook.anchor.set(0.55, 0.99); // original anchor
        hook.scale.set(XE);
        hook.visible = false;
        towerComposition.addChild(hook);
        hookSpriteRef.current = hook;
      }

      // Cable sprite (hook-cable texture, tracks tower body)
      if (sheet.textures['hook-cable']) {
        const cable = new Sprite(sheet.textures['hook-cable']);
        cable.label = 'tower-constraint-cable';
        cable.width = 140 * XE; // tower.width
        cable.zIndex = 2;
        cable.visible = false;
        towerComposition.addChild(cable);
        cableSpriteRef.current = cable;
      }

      // towers-container (child of tower-composition)
      const towersContainer = new Container();
      towersContainer.label = 'towers-container';
      towersContainer.zIndex = 1;
      towersContainer.sortableChildren = true;
      towerComposition.addChild(towersContainer);

      // --- coefficient container placeholder ---
      // (ResultsColumn handles this via HTML overlay)

      // ========= INITIALIZE PHYSICS =========
      const physics = new TowerPhysics(
        { width: SCENE_WIDTH, height: SCENE_HEIGHT, isMobile: false },
        { onFloorLanded: handleFloorLanded, onFloorFailed: handleFloorFailed, onShake: handleShake }
      );
      physics.start();
      physicsRef.current = physics;

      // Wire up rope-ready callback: at 50% rope drop, allow next build click
      physics.setOnRopeReady(() => {
        dispatch(setIsReadyThrowFloor(true));
      });

      // Create idle swinging demo floor
      physics.createIdleFloor();

      // ========= RENDER LOOP =========
      app.ticker.add(() => {
        if (destroyed) return;

        // Rotate sun (360° over 15000ms ≈ 0.007 rad/frame at 60fps)
        if (sunSpriteRef.current) {
          sunSpriteRef.current.rotation += (Math.PI * 2) / (15000 / 16.67);
        }

        // Drift clouds
        const clouds = cloudsContainerRef.current;
        if (clouds) {
          for (const child of clouds.children) {
            const cloud = child as Sprite;
            cloud.x += (cloud as any)._speed || 0.1;
            if (cloud.x > SCENE_WIDTH + 300) cloud.x = -300;
            if (cloud.x < -400) cloud.x = SCENE_WIDTH + 300;
          }
        }

        // Sync floor sprites with physics bodies
        const allFloors = physics.getFloors();
        const sh = sheetRef.current;
        if (!sh) return;

        for (const f of allFloors) {
          let container = floorSpritesRef.current.get(f.index);
          if (!container) {
            // Determine texture key
            let texKey: string;
            if (f.floorInfo.bonusType != null && f.floorInfo.bonusType >= 0) {
              texKey = BONUS_FRAME[f.floorInfo.bonusType] || 'tower-1';
            } else {
              texKey = TOWER_FRAME[f.floorInfo.floorType] || 'tower-1';
            }

            const tex = sh.textures[texKey];
            if (!tex) continue;

            // Create container + sprite (matching original pattern)
            container = new Container();
            container.label = 'tower-container';
            container.sortableChildren = true;

            const sprite = new Sprite(tex);
            sprite.anchor.set(0.5);
            sprite.label = 'tower';

            // Scale sprite to match uniform physics body size
            sprite.width = TOWER_BODY_W * XE;
            sprite.height = TOWER_BODY_H * XE;

            // Frozen tint
            if (f.floorInfo.bonusType === 0) {
              sprite.tint = 0x88ccff;
            }

            container.addChild(sprite);
            towersContainer.addChild(container);
            floorSpritesRef.current.set(f.index, container);
          }

          // Sync position/rotation from physics body
          container.position.set(f.body.position.x, f.body.position.y);
          container.rotation = f.body.angle;
        }

        // Sync hook sprite to constraintA.pointB
        const hookPos = physics.getHookPosition();
        const currentFloor = physics.getCurrentFloor();
        const hook = hookSpriteRef.current;
        const cable = cableSpriteRef.current;

        if (hookPos && currentFloor && hook) {
          hook.visible = true;
          hook.position.set(hookPos.x, hookPos.y);

          // Cable sprite follows the tower body, extends upward
          if (cable) {
            cable.visible = true;
            const body = currentFloor.body;
            cable.position.set(body.position.x, body.position.y);
            cable.rotation = body.angle;
            // anchor.y extends cable above the tower
            const floorH = body.bounds.max.y - body.bounds.min.y;
            cable.anchor.set(0.5, 1 + floorH / 87);
            // Scale cable height to reach from tower top toward hook
            const dy = body.position.y - floorH / 2 - hookPos.y;
            cable.height = Math.max(0, dy);
          }
        } else {
          if (hook) hook.visible = false;
          if (cable) cable.visible = false;
        }

        // Draw vertical line from top of screen to hook (crane cable)
        // We'll use a simple Graphics overlay for this
      });

      // Add crane cable graphics (vertical line from top to hook)
      const craneGfx = new Graphics();
      craneGfx.label = 'crane-cable';
      craneGfx.zIndex = 10;
      towerComposition.addChild(craneGfx);

      // Update crane cable in render loop
      app.ticker.add(() => {
        if (destroyed) return;
        const hookPos = physics.getHookPosition();
        craneGfx.clear();
        if (hookPos && hookSpriteRef.current?.visible) {
          craneGfx.moveTo(hookPos.x, -SCENE_HEIGHT);
          craneGfx.lineTo(hookPos.x, hookPos.y - 30);
          craneGfx.stroke({ width: 3, color: 0x555555, alpha: 0.6 });
        }
      });
    };

    init();

    return () => {
      destroyed = true;
      physicsRef.current?.destroy();
      physicsRef.current = null;
      appRef.current?.destroy(true);
      appRef.current = null;
      floorSpritesRef.current.clear();
    };
  }, [handleFloorLanded, handleFloorFailed, handleShake]);

  // React to new floor data
  useEffect(() => {
    if (!physicsRef.current || floorData.length === 0) return;
    if (floorData.length === prevFloorCountRef.current) return;

    const isFirstFloor = prevFloorCountRef.current === 0;
    prevFloorCountRef.current = floorData.length;

    // Remove idle demo floor sprite if it exists
    const idleSprite = floorSpritesRef.current.get(-1);
    if (idleSprite) {
      idleSprite.destroy();
      floorSpritesRef.current.delete(-1);
    }
    physicsRef.current.removeIdleFloor();

    const latest = floorData[floorData.length - 1];

    if (isFirstFloor) {
      // First floor: just create and swing (no drop), play hang sound
      physicsRef.current.createHangingFloor(latest.index, latest.floorInfo, latest.outcome);
      soundService.play('hang');
    } else {
      // Subsequent floors: drop current floor first, then create new one
      physicsRef.current.dropFloor();
      soundService.play('hang');

      // After a delay for the drop, create the new hanging floor (600ms per doc)
      setTimeout(() => {
        physicsRef.current?.createHangingFloor(latest.index, latest.floorInfo, latest.outcome);
      }, 600);
    }
  }, [floorData]);

  // Scroll down on FINISH, reset on START
  useEffect(() => {
    if (gameStatus === 'FINISH') {
      // Scroll camera back down to origin (2000ms)
      scrollScene(0, true);
    } else if (gameStatus === 'START') {
      // Cancel any running scroll animation
      if (scrollAnimRef.current) {
        cancelAnimationFrame(scrollAnimRef.current);
        scrollAnimRef.current = null;
      }

      physicsRef.current?.reset();
      prevFloorCountRef.current = 0;

      // Reset camera offset and parallax container positions
      cameraYRef.current = 0;
      if (bgContainerRef.current) bgContainerRef.current.position.y = 0;
      if (cloudsContainerRef.current) cloudsContainerRef.current.position.y = 0;

      // Remove old floor sprites
      for (const [, sprite] of floorSpritesRef.current) {
        sprite.destroy();
      }
      floorSpritesRef.current.clear();

      // Recreate idle swinging floor
      physicsRef.current?.createIdleFloor();
    }
  }, [gameStatus, scrollScene]);

  return (
    <CanvasWrapper ref={wrapperRef} id="scene-app" />
  );
}
