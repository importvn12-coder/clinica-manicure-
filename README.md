# Samires - Sistema de Agendamento

Sistema completo para nail studio/manicure premium com site responsivo, agendamento online, painel administrativo, API Express e MongoDB.

## Estrutura

```txt
samires-manicure/
├── frontend/   # React + Vite + Tailwind CSS
├── backend/    # Node.js + Express + MongoDB
└── README.md
```

## Funcionalidades

- Home premium com visual delicado, galeria, avaliações, localização e WhatsApp.
- Catálogo de serviços com preço, duração e imagem.
- Lista de profissionais com fotos públicas e horários disponíveis.
- Agendamento via API: serviço, profissional, data, horário, nome e telefone.
- Mensagem automática para WhatsApp após confirmar.
- Login admin com JWT.
- Painel admin para ver/cancelar agendamentos, clientes, editar serviços e adicionar profissionais/horários.
- Loading, skeleton, toast notifications, navbar fixa, menu mobile e SEO básico.

## Rodar o backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Configure o arquivo `.env`:

```env
PORT=5000
MONGODB_URI=sua_url_mongodb_atlas
JWT_SECRET=um_segredo_forte
ADMIN_EMAIL=admin@samires.com
ADMIN_PASSWORD=admin123
FRONTEND_URL=http://localhost:5173
```

A API cria automaticamente o usuário admin, serviços e profissionais iniciais quando inicia.

## Rodar o frontend

```bash
cd frontend
npm install
npm run dev
```

Se a API estiver em outro endereço, crie `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000
```

## Rotas da API

- `POST /login`
- `GET /services`
- `POST /services`
- `PUT /services/:id`
- `DELETE /services/:id`
- `GET /barbers`
- `POST /barbers`
- `PUT /barbers/:id`
- `GET /appointments`
- `POST /appointments`
- `DELETE /appointments/:id`

As rotas de profissionais continuam usando `/barbers` internamente para manter compatibilidade com a arquitetura original.

Rotas administrativas exigem header:

```txt
Authorization: Bearer SEU_TOKEN
```

## Deploy na Vercel

### Frontend

1. Crie um projeto Vercel apontando para a pasta `frontend`.
2. Configure `VITE_API_URL` com a URL pública do backend.
3. Build command: `npm run build`.
4. Output directory: `dist`.

### Backend

1. Crie um projeto Vercel apontando para a pasta `backend`.
2. Configure `MONGODB_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` e `FRONTEND_URL`.
3. Faça deploy. O arquivo `backend/vercel.json` direciona as rotas para `api/index.js`.

## Credenciais iniciais

- E-mail: `admin@samires.com`
- Senha: `admin123`

Troque essas credenciais no `.env` antes de publicar.
