# 🧭 React Native Clean Architecture — Rick & Morty Explorer (TypeScript)

A React Native + TypeScript demo implementing **Clean Architecture**, **Redux Toolkit**, and **React Navigation**, featuring infinite scroll, animated Quick View, and detail view — powered by the [Rick & Morty API](https://rickandmortyapi.com/).

---

## 🚀 Overview

This project demonstrates a clean and modular architecture suitable for scalable mobile applications. It separates **UI, business logic, and data access**, ensuring testability and maintainability.

### ✅ Features
- Infinite scrolling list of characters (paginated fetch)
- Animated expand/collapse (Quick View)
- Details screen with full character info
- Redux Toolkit for state management
- Dependency Injection for use cases
- Unit tests with Jest & React Native Testing Library
- Fully typed with TypeScript

---

## 🏗️ Architecture Diagram

```mermaid
graph TD
  A[UI Layer] -->|dispatch fetchCharacters| B[Redux Toolkit Slice]
  B -->|calls| C[Use Case - Domain Layer]
  C -->|uses| D[Repository Interface]
  D -->|implemented by| E[Repository Impl - Data Layer]
  E -->|fetches| F[Character API]
  F -->|returns DTO| G[Mapper]
  G -->|maps to| H[Entity - Domain Model]
  H -->|returned to| B
  B -->|updates| A

```

### Folder Structure

```plaintext
src/
 ├── app/                # Navigation, root setup
 ├── core/               # Dependency Injection setup
 ├── data/               # API, mappers, repository implementations
 ├── domain/             # Entities, repository interfaces, use cases
 ├── presentation/       # Screens & components (UI)
 ├── services/           # Axios HTTP client
 ├── store/              # Redux slices & configuration
 ├── types/              # Type definitions
 └── tests/              # Unit & component tests
```

---

## 🧩 Clean Architecture Layers

### 1️⃣ Domain Layer (Business Rules)
- **Entities** — core data structures (`Character`)
- **Use Cases** — business actions (`GetCharactersUseCase`, `GetCharacterByIdUseCase`)
- **Repository Interfaces** — abstract contract for data access

### 2️⃣ Data Layer (Infrastructure)
- **Repositories Implementations** — connect domain with real data sources
- **Mappers** — convert DTOs → Domain Entities
- **Data Sources** — remote or local APIs

### 3️⃣ Presentation Layer (UI)
- **React Components / Screens** — List, Details
- **State Management** — Redux Toolkit slices & thunks
- **Animations** — LayoutAnimation for Quick View

### 4️⃣ App Layer
- **Navigation Container** — Stack navigation setup
- **Providers** — Redux store, SafeAreaView

---

## 🧠 Flow Diagram

```mermaid
graph LR
  UI[User Interaction] -->|dispatch fetchCharacters| Redux[Redux Slice]
  Redux -->|executes| UseCase[GetCharactersUseCase]
  UseCase --> Repo[CharacterRepositoryImpl]
  Repo --> API[CharacterApi]
  API --> Mapper[mapCharacter]
  Mapper --> Entity[Character Entity]
  Entity --> Redux
  Redux -->|state update| UI

```

---

## 🧪 Testing

**1. Unit Test:** `GetCharactersUseCase.test.ts` validates pagination logic.

**2. Component Test:** `CharacterCard.test.tsx` ensures Quick View expands and collapses properly.

Run tests:
```bash
yarn test
```

---

## ⚙️ Setup & Run

```bash
# 1️⃣ Create a new RN project
yarn create expo-app CleanArchRN --template expo-template-blank-typescript

# 2️⃣ Install dependencies
yarn add @reduxjs/toolkit react-redux @react-navigation/native @react-navigation/native-stack axios

# 3️⃣ Install dev deps
yarn add -D @testing-library/react-native @testing-library/jest-native jest

# 4️⃣ Copy src/ folder into project

# 5️⃣ Start app
yarn start
```

For iOS / Android:
```bash
yarn ios   # or yarn android
```

---

## 🧩 Dependency Injection Overview

```mermaid
graph TD;
  A[App] --> B[DI Container]
  B -->|Provides| C[UseCases]
  C -->|Depend on| D[Repositories]
  D -->|Implemented by| E[RepositoryImpl]
  E -->|Uses| F[CharacterApi]
```

### Example (DI Composition Root)
```ts
// src/core/di.ts
import { CharacterRepositoryImpl } from '../data/repositories/CharacterRepositoryImpl';
import { CharacterApi } from '../data/datasources/remote/CharacterApi';
import { httpClient } from '../services/httpClient';
import { GetCharactersUseCase } from '../domain/usecases/GetCharactersUseCase';
import { GetCharacterByIdUseCase } from '../domain/usecases/GetCharacterByIdUseCase';

const characterApi = new CharacterApi(httpClient);
const characterRepo = new CharacterRepositoryImpl(characterApi);

export const di = {
  getCharacters: new GetCharactersUseCase(characterRepo),
  getCharacterById: new GetCharacterByIdUseCase(characterRepo),
};
```

---

## 🧱 Key Tech Stack
| Layer | Technology |
|--------|-------------|
| UI | React Native + TypeScript |
| State | Redux Toolkit |
| Navigation | React Navigation (Stack) |
| API | Axios |
| Architecture | Clean Architecture (SOLID principles) |
| Testing | Jest + React Native Testing Library |

---

## 📘 License
MIT — free for educational and commercial use.

---

**Author:** Khaled Mowafy  
**Tech Stack:** React Native · TypeScript · Redux Toolkit · Clean Architecture
