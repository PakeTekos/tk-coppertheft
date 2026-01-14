import { Game } from './Game';

export interface Scene {
	enter(game: Game): Promise<void>;
	exit(game: Game): void;
}
