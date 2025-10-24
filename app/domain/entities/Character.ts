export interface Character {
id: number;
name: string;
status: 'Alive' | 'Dead' | 'unknown';
species: string;
image: string;
gender: string;
origin: string;
location: string;
}