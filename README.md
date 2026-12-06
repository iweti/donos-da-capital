# Donos da Capital

Site institucional do Donos da Capital Fut7 Clube, com Astro e Bun.

| Comando | Ação |
| --- | --- |
| `make install` | Instala as dependências com Bun |
| `make dev` | Inicia o servidor de desenvolvimento |
| `make check` | Verifica os arquivos Astro e TypeScript |
| `make build` | Gera o site estático em `dist/` |
| `make clean` | Remove `node_modules/` e preserva o `bun.lock` |

Os links oficiais e o próximo jogo são configurados em `src/content/club.ts`.
Preencha `startsAt` com o horário ISO 8601 e seu deslocamento de fuso.
Ao atualizar os dados, gere um novo build para publicar o conteúdo.

As fotos do destaque e da galeria vêm do perfil oficial do clube no Instagram.
As cópias locais estão em `src/assets/galeria/` e os links das publicações em
`src/content/gallery.ts`. O escudo e os grafismos vêm da referência visual.
