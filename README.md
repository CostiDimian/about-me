# About me

Pagina mea de profil: cine sunt, cum mă contactezi și unde mă găsești online.

**Live: [costidimian.me](https://costidimian.me)**

## Tehnologii

- [React](https://react.dev) 19
- [Vite](https://vite.dev) 8
- [React Icons](https://react-icons.github.io/react-icons/)
- CSS simplu, fără framework
- Găzduire pe GitHub Pages

## Rulare locală

Ai nevoie de [Node.js](https://nodejs.org) (o versiune LTS recentă).

```bash
git clone https://github.com/CostiDimian/about-me.git
cd about-me
npm install
npm run dev
```

| Comandă           | Ce face                                |
| ----------------- | -------------------------------------- |
| `npm run dev`     | Pornește serverul de dezvoltare        |
| `npm run build`   | Generează site-ul în `docs/`           |
| `npm run preview` | Servește local varianta din `docs/`    |

## Personalizare

Datele de pe pagină (nume, email, status, linkuri) sunt în [`src/config.js`](src/config.js).
Poza de profil este `src/pfp.jpg`, iar titlul și descrierea paginii sunt în `index.html`.

## Structură

```text
public/CNAME      domeniul personalizat, copiat în docs/ la build
src/config.js     datele de profil și linkurile
src/App.jsx       pagina
src/components/   avatar, particule, linkuri
src/index.css     stilurile
docs/             build-ul publicat (generat, nu se editează manual)
```

## Publicare

GitHub Pages servește folderul `docs/` de pe branch-ul `main`. După orice modificare:

```bash
npm run build
git add -A
git commit -m "Descrierea modificării"
git push
```
