import type { CharacterRepository } from '../repositories/CharacterRepository';


export class GetCharactersUseCase {
constructor(private repo: CharacterRepository) {}
execute(page: number) {
return this.repo.getCharacters(page);
}
}