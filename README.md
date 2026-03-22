# ON Office — Site Institucional

Site desenvolvido em **Next.js 14 + TypeScript + SASS**, com estética fiel ao guia visual PDF versão 12/2025.

## Estrutura do projeto

```
onoffice/
├── styles/
│   ├── _colors.scss      ← Paleta completa baseada no PDF (bem comentada)
│   └── globals.scss      ← Reset + variáveis CSS + classe .container
│
├── components/
│   ├── Header/           ← Nav responsiva com mobile drawer
│   ├── Hero/             ← Hero inspirado em TripAdvisor/Booking
│   ├── SearchBar/        ← Busca com local, data e faixa de preço
│   ├── RoomCard/         ← Card reutilizável baseado nas páginas do PDF
│   ├── RoomsSection/     ← Grid de cards das salas
│   ├── AboutSection/     ← Seção "Quem somos"
│   └── Footer/
│
└── pages/
    ├── _app.tsx
    └── index.tsx
```

## Como rodar

```bash
npm install
npm run dev
# Acesse http://localhost:3000
```

## Design

- **Paleta:** fundo preto-esverdeado + verde neon `#6dff1a` (cor de destaque da marca)
- **Mobile first:** todos os componentes partem do mobile e escalam via media queries
- **Tipografia:** Inter / system-ui
- **Geometria:** triângulos decorativos replicam o background do PDF

## Componente reutilizável: `RoomCard`

```tsx
<RoomCard
  title="Sala de Reunião"
  capacity={12}
  badge="Mais Vendido"
  features={['TV e quadro branco', 'Água e café']}
  prices={[
    { label: 'Avulso',     value: 'R$70/h' },
    { label: 'Pacote 5h',  value: 'R$60/h', sub: 'R$300 total' },
    { label: 'Pacote 10h', value: 'R$50/h', sub: 'R$500 total', featured: true },
  ]}
  benefits={[
    { icon: '📶', label: 'Internet 300M' },
    { icon: '🔒', label: 'Seg. 24h' },
  ]}
/>
```
