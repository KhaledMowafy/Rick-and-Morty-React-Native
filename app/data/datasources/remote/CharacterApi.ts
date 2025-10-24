import type { AxiosInstance } from 'axios';


export class CharacterApi {
constructor(private http: AxiosInstance) {}


async fetchCharacters(page: number) {
const { data } = await this.http.get(`/character`, { params: { page } });
return data as {
info: { next: string | null };
results: any[];
};
}


async fetchCharacterById(id: number) {
const { data } = await this.http.get(`/character/${id}`);
return data as any;
}
}