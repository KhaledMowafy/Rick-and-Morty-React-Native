import { CharacterRepositoryImpl } from '../data/repositories/CharacterRepositoryImpl';
import { CharacterApi } from '../data/datasources/remote/CharacterApi';
import { httpClient } from '../services/httpClient';
import { GetCharacterByIdUseCase } from '../domain/usecases/GetCharacterByIdUseCase';
import { GetCharactersUseCase } from '../domain/usecases/GetCharactersUseCase';


const characterApi = new CharacterApi(httpClient);
const characterRepo = new CharacterRepositoryImpl(characterApi);


export const di = {
getCharacters: new GetCharactersUseCase(characterRepo),
getCharacterById: new GetCharacterByIdUseCase(characterRepo),
};