import type { Character } from '../entities/Character';


export interface CharacterRepository {
getCharacters(page: number): Promise<{ results: Character[]; nextPage: number | null }>;
getCharacterById(id: number): Promise<Character>;
}