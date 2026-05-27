# docker-apache-dio

Desafio do bootcamp da **DIO**: hospedar uma aplicação HTML em um container **Apache (httpd)** usando **Docker Compose**.

Aqui o desafio foi um pouco além do "Hello World" — a página estática usa HTML, CSS moderno (grid, gradientes, fundo animado) e um pouco de JavaScript (contador de tempo, contador de visitas via `localStorage`, botão de copiar comando).

## Stack

- **Apache httpd** (imagem oficial `httpd:latest`) servindo arquivos estáticos
- **Docker Compose** orquestrando o serviço
- **HTML + CSS + JavaScript** puros, sem build step

## Estrutura

```
docker-apache-dio/
├── docker-compose.yml
├── README.md
└── website/
    ├── index.html
    ├── css/
    │   └── style.css
    └── js/
        └── script.js
```

O volume `./website` é montado em `/usr/local/apache2/htdocs` dentro do container, então qualquer alteração nos arquivos é refletida imediatamente (basta dar refresh no navegador).

## Como rodar

Pré-requisitos: **Docker** e **Docker Compose** instalados.

```bash
git clone https://github.com/HenriqueOs98/docker-apache-dio.git
cd docker-apache-dio
docker compose up -d
```

Abra no navegador:

```
http://localhost
```

Para derrubar:

```bash
docker compose down
```

## docker-compose.yml

```yaml
version: '3.9'

services:
  apache:
    image: httpd:latest
    container_name: my-apache-app
    ports:
      - '80:80'
    volumes:
      - ./website:/usr/local/apache2/htdocs
    restart: unless-stopped
```

## Possíveis evoluções

- Trocar `httpd` por `php:apache` e adicionar formulário com backend PHP
- Adicionar serviço MySQL + phpMyAdmin para persistir dados
- Configurar HTTPS via reverse proxy (Nginx ou Traefik)
- Servir via GitHub Pages para uma demo online

---

Feito por [@HenriqueOs98](https://github.com/HenriqueOs98) — Bootcamp DIO.
