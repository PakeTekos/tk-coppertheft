import { System } from "@engine/core/System";
import { DiodeSystem } from "./DiodeSystem";
import { TransformComponent } from "@engine/components/TransformComponent";
import { VoltmeterComponent } from "../Components/VoltmeterComponent";
import { VOLTAGE_ANGLES, TOLERANCE } from "../VoltmeterConfig";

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

    constructor() {
        super(100); // High priority
    }

    public update(delta: number): void {
        if (this.state !== GameState.PLAYING || !this.world) return;

        const needleEntities = this.world.getEntitiesWith(VoltmeterComponent, TransformComponent);
        if (needleEntities.length === 0) return;

        const needleTransform = needleEntities[0].getComponent(TransformComponent)!;

        if (this.isNeedleInTarget(needleTransform.rotation)) {
            // Player is in target zone
            this.holdTimer += delta;

            // Forgiving: Decrease danger slightly when in zone
            this.dangerLevel = Math.max(0, this.dangerLevel - delta * 0.5);

            if (this.holdTimer >= this.TARGET_HOLD_TIME) {
                this.completeCurrentRound();
            }
        } else {
            // Player is OUT of target zone

            // Only increase danger if grace period has expired
            if (this.gracePeriodTimer > 0) {
                this.gracePeriodTimer -= delta;
            } else {
                this.dangerLevel += delta;
            }

            // Decay the hold timer if out of zone
            this.holdTimer = Math.max(0, this.holdTimer - delta * 0.5);

            if (this.dangerLevel >= this.MAX_DANGER) {
                console.log("[GameLogicSystem] Danger limit reached! Game Over.");
                this.setState(GameState.GAME_OVER);
            }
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
    }

    public getCurrentRound(): number {
        return this.currentRound;
    }

    public getCurrentTarget(): string | null {
        return this.currentTarget;
    }
}

