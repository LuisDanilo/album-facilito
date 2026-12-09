## Setup CLAUDE.md

Se solicita a Claude crear los archivos CLAUDE.md con el siguiente prompt

```txt
Create CLAUDE.md files for album-facilito. The root claude file should have overview about the product and its parts. It's an application to collect albums of "Cody" (a pet), checking the stickers of the album. This project is composed by frontend application and backend API. Create claude file per part. Backend should be in services/album-facilito/api and frontend in apps/album-facilito/web.
```

A continuación se configura el contexto del proyecto, entre cada setup se recomienda reiniciar claude para que tenga siempre el ultimo contexto.

## Setup Context7

**[Context7](https://context7.com/)** es una plataforma para mantener actualizado a agentes de AI respecto a las herramientas que utilizan, ejemplo: Si un modelo fue entrenado con código de NextJS, pero dicho framework se actualiza el o los agentes que usen ese modelo no se enteran de dichos cambios porque su entrenamiento se hizo con una versión anterior, es en ese sentido que Context7 soluciona esa carencia de los modelos de IA, logrando mantener actualizado a los mismos.

Se realiza el registro en la plataforma, y posteriormente se instala y configura Context7 como un MCP.

```bash
npx ctx7 setup
```

Posteriormente, para que los agentes sepan explicitamente que se debe usar context7, se agrega al archivo root CLAUDE.md la instrucción para que se utilice context7 al instalar o desarrollar software.

```markdown
When installing or developing software use context7 MCP.
```

Reiniciar claude para que tome los cambios como parte del contexto.

## Setup Monorepo con Turborepo

Se solicita a Clade que configure un monorepo en esta carpeta/proyecto con el siguiente prompt

```text
Use this folder to setup a monorepo for album-facilito project using the latest version of turborepo. Make two workspaces for apps and apis. Use pnpm to manage versions. Add to root CLAUDE.md file relevant information about said workspaces.
```

## Setup Backend API NestJS

Se solicita a Claude que cree una api con NestJS con el siguiente prompt

```text
Create an API for album-facilito project using nestjs latest version using typescript. Only create the  setup with dependencies needed to run, test and lint. Add to root CLAUDE.md file details about this project and update CLAUDE.md for API including relevant information for development.
```

## Setup Frontend NextJS

Se solicita a Claude que cree un app web con NextJS con el siguiente prompt

```text
Create a frontend NextJS 16 application using Typescript and MUI. Just do the setup with dependencies needed to run, test and lint. Add to root CLAUDE.md file details about this project and update CLAUDE.md for WebApo including relevant information for development.
```

## Agregar skills

Se agregan las siguientes skills para frontend

```bash
# NextJS best practices
npx skills add https://github.com/vercel-labs/openreview --skill next-best-practices
# React best practices
npx skills add https://github.com/vercel-labs/agent-skills --skill vercel-react-best-practices
```

Se agregan las siguientes skills para backend

```bash
# NexsJS skill
npx skills add https://github.com/kadajett/agent-nestjs-skills --skill nestjs-best-practices
```

Se crea una skill personalizado para testing usando un plugin de Claude llamado "skill-creator"

Se agrega "skill-creator" a Claude

```bash
/plugin marketplace add anthropics/skills
```

Se le solicita a Claude que agregue las librerias para tests en frontend y backend, y que cree un skill

```text
Add tests libraries for frontend and backend projects to do BDD testing using Gherkin.

Create a skill called bdd-gherkin, this skill should indicate how create testing for NextJS applications and  NestJS APIs.
```

Agregamos Playright como MCP para test E2E y para revisar le funcionamiento de caracteristicas desarrolladas directamente en el navegador.

```bash
claude  mcp add playwright npx @playwright/mcp@latest --scope project
```

## Primer feature
Se le solicita a Claude crear las aplicaciones backend y frontend con el siguiente prompt

```text
Create a feature to allow a set of albums in the home page and when i click on some album show the cody stickers.
In frontend application use skills next-best-practices and vercel-react-best-practices.
In backend application project use skills agent-nestjs-skills.
Create tests for both using skill bdd-gherkin.
```

## Segundo feature con plan mode
Se activa el modo plan en Claude y se le solicita agregar una caracteristica con el siguiente prompt

```text
Create a simple signup/login using email and password. For sign up ask extra field "name". After login redirect to dashboard /username. Use JWT to handle authentication.
```

## Tercer feature con Spec Driven Development
Se inicia una nueva sesión de Claude y se agrega al context de la sesión las siguientes instrucciones

```text
For this session we need to follow the spec driven development workflow: spec, plan, tasks and implement.
For spec, plan and tasks create documents when you have the information: spec.md, plan.md and tasks.md.
Spec document should consider the intention of the change we need to follow.
Plan document should consider technical details and the spec file. Should organize work in phases.
Tasks document should use plan file to create tasks with an indicator. A tasks is marked as completed when we indicate we are ready for implementation.
I want to create an onboarding flow so that users who create an account add a sticker to their album in the same session; this will help company with its aquisition strategy.
```

## Cuarta feature con Spec Driven Development y OpenSpec
Se instala el framework **OpenSpec** que agrega una serie de herramientas a nuestros agentes para desarrollar con SDD.
Luego, se inicializa en el proyecto.

```bash
# Instalación
npm install -g @fission-ai/openspec@latest
# Inicialización
openspec init
```

Una vez inicializado se puede hacer uso de openspec para crear un nuevo feature en Claude usando la skill ```/openspec-propose``` y el prompt

```ŧext
We need a top stickers and albums linked in home page to generate engagement.
```

Cuando finalice el feature se puede consolidar los documentos md creados con el comando ```/openspec-archive-change```

## Worktrees
