import type { CharacterRepository } from "../../domain/repositories/CharacterRepository";
import type { Character } from "../../domain/entities/Character";
import { CharacterApi } from "../datasources/remote/CharacterApi";
import { mapCharacter } from "../mappers/characterMapper";

export class CharacterRepositoryImpl implements CharacterRepository {
    constructor(private api: CharacterApi) {}

    async getCharacters(
        page: number
    ): Promise<{ results: Character[]; nextPage: number | null }> {
        const data = await this.api.fetchCharacters(page);
        const results = data.results.map(mapCharacter);
        const nextPage = data.info.next
            ? Number(new URL(data.info.next).searchParams.get("page"))
            : null;
        return { results, nextPage };
    }

    async getCharacterById(id: number): Promise<Character> {
        const dto = await this.api.fetchCharacterById(id);
        return mapCharacter(dto);
    }
}
