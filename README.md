# Todo App

React + Vite ile yapılmış bir todo uygulaması. Görev ekleme, tamamlama, silme, filtreleme, isteğe bağlı tarih ve light/dark tema destekler. Veriler `localStorage` ile tarayıcıda saklanır.

Tasarım ilhamı: [Frontend Mentor – Todo app](https://www.frontendmentor.io/challenges/todo-app-Su1_KokOW).

## Özellikler

- Yeni todo ekleme (isteğe bağlı tarih/saat)
- Tamamlandı olarak işaretleme / silme
- Filtreler: All · Active · Completed
- Clear Completed
- Light / dark tema (CSS variables)
- Responsive filtre UI (mobil / desktop)
- Todo listesinin `localStorage` ile kalıcılığı

## Teknolojiler

- React 19
- Vite 7
- CSS (`@layer`, CSS variables, container queries)

## Kurulum

```bash
npm install
npm run dev
```

Tarayıcıda genelde `http://localhost:5173` açılır.

## Diğer komutlar

```bash
npm run build    # production build
npm run preview  # build önizleme
npm run lint     # ESLint
```

## Proje yapısı

```
src/
├── App.jsx                 # state: todos, theme, filter
├── main.jsx
├── index.css
└── components/
    ├── Header.jsx          # başlık + tema toggle
    ├── TodoInput.jsx       # form + tarih
    ├── TodoList.jsx        # liste, checkbox, silme
    └── ListFooter.jsx      # items left, filtreler, clear
```

## Öğrenme notları

Bu projede özellikle şunlar pratik edildi:

- **Tek kaynak state** — filtre görünümü (`filteredTodos`) ile master liste (`todos`) ayrımı
- Silme / clear işlemlerinin her zaman master liste üzerinden güncellenmesi (`setTodos(prev => ...)`)
- Controlled input ve form submit
- `useEffect` ile DOM class (tema) ve `localStorage` senkronu
- CSS variables ile tema; mobil/desktop için ayrı filtre yüzeyi, aynı handler

## Lisans

Kişisel / eğitim amaçlı proje.
