import { System } from "@engine/core/System";
import { DiodeSystem } from "./DiodeSystem";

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

    constructor() {
        super(100); // High priority
    }

    public update(delta: number): void {
        // Core game loop logic will be added in Issue 202
    }

    /**
     * Resets all variables and starts a fresh game.
     */
    public startGame(): void {
        this.currentRound = 0;
        this.completedTargets = [];
        this.currentTarget = null;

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
            // In Issue 103 we might add a delay before starting next round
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

