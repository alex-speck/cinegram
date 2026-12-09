# Cinegram

Aplicativo mobile para descobrir filmes e registrar suas próprias resenhas. Os dados dos filmes vêm da API do [TMDB](https://www.themoviedb.org/), e as resenhas ficam salvas localmente no aparelho.

## Sobre o app

O Cinegram se conecta à API do TMDB e oferece:

- **Mais bem avaliados**: lista dos filmes com as melhores notas, exibidos em cartas.
- **Lançamentos**: filmes recém-lançados ou em cartaz.
- **Busca**: pesquisa de filmes por nome.
- **Resenhas locais**: depois de escolher um filme, você registra a data em que assistiu, uma nota de 0 a 10 (aceita decimais, como 8.5) e o texto da resenha. Tudo é salvo em um banco SQLite no próprio dispositivo, sem necessidade de conta ou servidor.

## Tecnologias

- React Native com Expo
- TypeScript
- TanStack Query (cache e requisições)
- expo-sqlite (armazenamento local)
- API do TMDB

## Pré-requisitos

- [Node.js](https://nodejs.org/) 18 ou superior
- npm
- Aplicativo **Expo Go** no celular (Android ou iOS), ou um emulador configurado

## Como rodar

1. Clone o repositório:

   ```bash
   git clone https://github.com/alex-speck/cinegram.git
   cd cinegram
   ```

2. Instale as dependências:

   ```bash
   npm install
   ```

3. Crie um arquivo `.env` na raiz do projeto com as variáveis abaixo:

   ```dotenv
   EXPO_PUBLIC_TMDB_BASE_URL=https://api.themoviedb.org/3
   EXPO_PUBLIC_TMDB_ACCESS_TOKEN=seu_token_de_acesso_do_tmdb
   ```

   > Para gerar um token próprio, crie uma conta gratuita no TMDB e copie o **API Read Access Token** em *Configurações > API*.

4. Inicie o projeto:

   ```bash
   npx expo start
   ```

5. Abra o app:
   - **Celular**: escaneie o QR Code com o Expo Go.
   - **Android (emulador)**: pressione `a` no terminal.
   - **iOS (simulador, apenas macOS)**: pressione `i` no terminal.

## Variáveis de ambiente

| Variável | Descrição |
| --- | --- |
| `EXPO_PUBLIC_TMDB_BASE_URL` | URL base da API do TMDB (`https://api.themoviedb.org/3`) |
| `EXPO_PUBLIC_TMDB_ACCESS_TOKEN` | Token de acesso (Bearer) da API do TMDB |

## Observações

- O arquivo `.env` não deve ser versionado. Confirme que ele está no `.gitignore`.
- Se alterar o schema do banco durante o desenvolvimento (por exemplo, adicionar uma coluna), desinstale o app ou apague o banco local para ele ser recriado, já que o `CREATE TABLE IF NOT EXISTS` não altera tabelas existentes.

## Autor

[alex-speck](https://github.com/alex-speck)