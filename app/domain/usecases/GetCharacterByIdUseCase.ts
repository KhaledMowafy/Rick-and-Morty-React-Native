import type { CharacterRepository } from '../repositories/CharacterRepository';


export class GetCharacterByIdUseCase {
constructor(private repo: CharacterRepository) {}
execute(id: number) {
return this.repo.getCharacterById(id);
}
}