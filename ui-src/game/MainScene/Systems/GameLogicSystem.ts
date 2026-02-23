import { System } from "@engine/core/System";
import { DiodeSystem } from "./DiodeSystem";
import { TransformComponent } from "@engine/components/TransformComponent";
import { VoltmeterComponent } from "../Components/VoltmeterComponent";
import { VOLTAGE_ANGLES, TOLERANCE } from "../VoltmeterConfig";
import { AudioComponent } from "@engine/components/AudioComponent";
import { ShakeComponent } from "@engine/components/ShakeComponent";
import { Entity } from "@engine/core/Entity";

import soundSwitchOn from "../../../assets/sound/switch_on.mp3";
import soundSwitchOff from "../../../assets/sound/switch_off.mp3";
import soundPowerDown from "../../../assets/sound/power down.mp3";
import soundOpenDoor from "../../../assets/sound/open_door.mp3";
import soundWireCut from "../../../assets/sound/wire_cut.mp3";
import soundAmbiance from "../../../assets/sound/ambiance.mp3";
import soundElectricShock from "../../../assets/sound/electric_shock.mp3";

export enum GameState {
    IDLE = 'IDLE',
    PLAYING = 'PLAYING',
    ROUND_WIN = 'ROUND_WIN',
    GAME_OVER = 'GAME_OVER',
    GAME_WIN = 'GAME_WIN'
}

export class GameLogicSystem extends System {
    private state: GameState = GameState.IDLE;
    private currentRound: number = 0;
    private totalRounds: number = 5;

    private availableTargets: string[] = ["500", "400", "300", "200", "100", "0"];
    private completedTargets: string[] = [];
    private currentTarget: string | null = null;

    private holdTimer: number = 0;
    private readonly TARGET_HOLD_TIME: number = 120; // ~2 seconds at 60fps

    private dangerLevel: number = 0;
    private readonly MAX_DANGER: number = 300; // ~5 seconds of failure at 60fps

    private gracePeriodTimer: number = 0;
    private readonly ROUND_START_GRACE_PERIOD: number = 1.0; // ~1 seconds at 60fps

    public onFinish?: (success: boolean) => void;

    private readonly SOUNDS = {
        SWITCH_ON: soundSwitchOn,
        SWITCH_OFF: soundSwitchOff,
        POWER_DOWN: soundPowerDown,
        OPEN_DOOR: soundOpenDoor,
        WIRE_CUT: soundWireCut,
        AMBIANCE: soundAmbiance,
        ELECTRIC_SHOCK: soundElectricShock
    };

    private soundEntities: Map<string, Entity> = new Map();

    constructor() {
        super(100); // High priority
    }

    public update(delta: number): void {
        if (!this.world) return;
        if (this.state !== GameState.PLAYING && this.state !== GameState.ROUND_WIN) return;

        const isRoundWin = this.state === GameState.ROUND_WIN;
        const needleEntities = this.world.getEntitiesWith(VoltmeterComponent, TransformComponent);
        if (needleEntities.length === 0) return;

        const needleTransform = needleEntities[0].getComponent(TransformComponent)!;

        const isInTarget = this.isNeedleInTarget(needleTransform.rotation);
        const isGracePeriod = this.gracePeriodTimer > 0;

        // Danger decays if: in target, in grace period, OR during round transition (ROUND_WIN)
        if (isInTarget || isGracePeriod || isRoundWin) {
            // Player is valid (in zone, recovering during grace period, or between rounds)

            // Decrease danger: faster during grace period or round transition
            const decayRate = (isGracePeriod || isRoundWin) ? 1.5 : 0.5;
            this.dangerLevel = Math.max(0, this.dangerLevel - delta * decayRate);

            // Needle/Hold logic only during active play
            if (this.state === GameState.PLAYING) {
                if (isInTarget) {
                    this.holdTimer += delta;
                    if (this.holdTimer >= this.TARGET_HOLD_TIME) {
                        this.completeCurrentRound();
                    }
                }

                if (isGracePeriod) {
                    this.gracePeriodTimer -= delta;
                }
            }
        } else {
            // Failure state: Outside zone AND grace period expired (strict PLAYING state check implicit)
            this.dangerLevel += delta;

            // Decay the hold timer if out of zone
            this.holdTimer = Math.max(0, this.holdTimer - delta * 0.5);

            if (this.dangerLevel >= this.MAX_DANGER) {
                console.log("[GameLogicSystem] Danger limit reached! Game Over.");
                this.setState(GameState.GAME_OVER);
            }
        }

        // Update Shake Intensity
        this.updateShakeIntensity();
    }

    private updateShakeIntensity(): void {
        const shakes = this.world?.getEntitiesWith(ShakeComponent);
        if (!shakes) return;

        const dangerRatio = this.dangerLevel / this.MAX_DANGER;
        const intensity = dangerRatio > 0.2 ? (dangerRatio - 0.2) * 12.5 : 0;

        for (const entity of shakes) {
            const shake = entity.getComponent(ShakeComponent)!;
            shake.intensity = intensity;
        }
    }



    /**
     * Checks if the needle's current rotation is within the target zone for a given value.
     */
    public isNeedleInTarget(rotation: number): boolean {
        if (!this.currentTarget) return false;

        const targetAngle = VOLTAGE_ANGLES[this.currentTarget];
        if (targetAngle === undefined) return false;

        return Math.abs(rotation - targetAngle) <= TOLERANCE;
    }


    /**
     * Resets all variables and starts a fresh game.
     */
    public startGame(): void {
        this.currentRound = 0;
        this.completedTargets = [];
        this.currentTarget = null;
        this.holdTimer = 0;
        this.dangerLevel = 0;

        // Ensure all diodes are off initially
        const diodeSystem = this.world?.getSystem(DiodeSystem);
        if (diodeSystem) {
            this.availableTargets.forEach(val => diodeSystem.setDiode(val, 0, false));
        }

        this.playSound(this.SOUNDS.AMBIANCE, 0.4, true); // Lower volume for background buzzing
        this.startNewRound();
    }

    /**
     * Starts a new round by picking a random uncompleted target diode.
     */
    public startNewRound(): void {
        const remaining = this.availableTargets.filter(t => !this.completedTargets.includes(t));

        if (remaining.length === 0 || this.currentRound >= this.totalRounds) {
            this.setState(GameState.GAME_WIN);
            return;
        }

        // Pick a random target from remaining
        const randomIndex = Math.floor(Math.random() * remaining.length);
        this.currentTarget = remaining[randomIndex];
        this.currentRound++;
        this.holdTimer = 0;
        this.gracePeriodTimer = this.ROUND_START_GRACE_PERIOD;

        console.log(`[GameLogicSystem] Starting Round ${this.currentRound}. Target: ${this.currentTarget}`);

        // Turn on the target diode
        const diodeSystem = this.world?.getSystem(DiodeSystem);
        if (diodeSystem && this.currentTarget) {
            diodeSystem.setDiode(this.currentTarget, 0, true);
            this.playSound(this.SOUNDS.SWITCH_ON);
        }

        this.setState(GameState.PLAYING);
    }

    public completeCurrentRound(): void {
        if (this.currentTarget) {
            this.completedTargets.push(this.currentTarget);

            // Turn off the diode
            const diodeSystem = this.world?.getSystem(DiodeSystem);
            if (diodeSystem) {
                diodeSystem.setDiode(this.currentTarget, 0, false);
                this.playSound(this.SOUNDS.SWITCH_OFF);
                this.playSound(this.SOUNDS.POWER_DOWN);
            }
        }

        if (this.currentRound >= this.totalRounds) {
            this.setState(GameState.GAME_WIN);
        } else {
            this.setState(GameState.ROUND_WIN);
            // Delay before starting next round
            setTimeout(() => {
                this.startNewRound();
            }, 1500);
        }
    }

    public getState(): GameState {
        return this.state;
    }

    public setState(state: GameState): void {
        console.log(`[GameLogicSystem] State changed to: ${state}`);
        this.state = state;

        if (state === GameState.GAME_OVER) {
            this.playSound(this.SOUNDS.ELECTRIC_SHOCK);
            this.stopSound(this.SOUNDS.AMBIANCE);
        }

        if (state === GameState.GAME_WIN) {
            this.playSound(this.SOUNDS.OPEN_DOOR);
            this.stopSound(this.SOUNDS.AMBIANCE);
            setTimeout(() => {
                this.playSound(this.SOUNDS.WIRE_CUT);
            }, 1000); // Play wire cut after door creak
        }

        if (state === GameState.GAME_WIN || state === GameState.GAME_OVER) {
            if (this.onFinish) {
                const isWin = state === GameState.GAME_WIN;
                const delay = isWin ? 3500 : 2500; // Longer delay for win to fit two sounds
                setTimeout(() => {
                    this.onFinish!(isWin);
                }, delay);
            }
        }
    }

    private stopSound(url: string): void {
        const entity = this.soundEntities.get(url);
        if (entity) {
            const audio = entity.getComponent(AudioComponent);
            if (audio) {
                audio.stop();
            }
        }
    }

    private playSound(url: string, volume: number = 1.0, loop: boolean = false): void {
        if (!this.world) return;

        let entity = this.soundEntities.get(url);
        if (!entity) {
            entity = new Entity(`Sound_${url}`);
            entity.addComponent(new AudioComponent(url, { volume, loop }));
            this.world.addEntity(entity);
            this.soundEntities.set(url, entity);
        }

        const audio = entity.getComponent(AudioComponent);
        if (audio) {
            audio.volume = volume;
            audio.loop = loop;
            audio.play();
        }
    }

    public getCurrentRound(): number {
        return this.currentRound;
    }

    public getCurrentTarget(): string | null {
        return this.currentTarget;
    }

    public getDangerLevel(): number {
        return this.dangerLevel;
    }

    public getMaxDanger(): number {
        return this.MAX_DANGER;
    }
}

