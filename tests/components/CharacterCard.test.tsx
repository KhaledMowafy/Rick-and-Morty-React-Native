import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
// If ESM => uncomment the next line
// import { jest } from '@jest/globals';
import { CharacterCard } from "../../app/presentation/components/CharacterCard";
import type { Character } from "../../app/domain/entities/Character";

const mock: Character = {
  id: 1,
  name: "Rick Sanchez",
  status: "Alive",
  species: "Human",
  image: "https://rickandmortyapi.com/api/character/avatar/1.jpeg",
  gender: "Male",
  origin: "Earth (C-137)",
  location: "Citadel of Ricks",
};

test("toggles quick view on press", () => {
  const onPress = jest.fn();
  const { getByLabelText, queryByText } = render(
    <CharacterCard data={mock} onPress={onPress} />
  );

  expect(queryByText(/Origin:/i)).toBeNull();

  fireEvent.press(getByLabelText("quickview-1"));
  expect(queryByText(/Origin:/i)).not.toBeNull();

  fireEvent.press(getByLabelText("quickview-1"));
  expect(queryByText(/Origin:/i)).toBeNull();
});

test("navigates on card press", () => {
  const onPress = jest.fn();
  const { getByLabelText } = render(
    <CharacterCard data={mock} onPress={onPress} />
  );

  fireEvent.press(getByLabelText("card-1"));
  expect(onPress).toHaveBeenCalled();
});
