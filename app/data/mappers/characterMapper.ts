import type { Character } from "../../domain/entities/Character";

export function mapCharacter(dto: any): Character {
    return {
        id: dto.id,
        name: dto.name,
        status: dto.status,
        species: dto.species,
        image: dto.image,
        gender: dto.gender,
        origin: dto.origin?.name ?? "Unknown",
        location: dto.location?.name ?? "Unknown",
    };
}
