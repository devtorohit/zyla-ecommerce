# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


// temp css 

.nav-links-container {
    display: flex;
    align-items: center;
    justify-content: center;
    list-style: none;
    gap: 32px;
    margin: 0;
    padding: 0;
    width: 100%;
}

.nav-item-root {
    padding: 14px 0;
}

.nav-link {
    text-decoration: none;
    color: var(--text-main);
    transition: color 0.2s ease;
    letter-spacing: 0.3px;
    cursor: pointer;
}

.nav-link:hover,
.active-link {
    color: var(--brand-color);
}

.full-width-mega-dropdown {
    position: absolute;
    width: 100vw;
    background: var(--surface-color, #FFFFFF);
    box-shadow: 0px 12px 30px rgba(0, 0, 0, 0.05);
    left: 50%;
    z-index: 9999;
    padding: 35px 0;
    display: none;
    border-bottom: 1px solid var(--border-color, #E5E5E5);
    transform: translateX(-50%);
}

.nav-item-root:hover .full-width-mega-dropdown {
    display: block;
}

.mega-menu-grid-wrapper {
    max-width: 1200px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
}

.mega-menu-column{
    display: flex;
    flex-direction: column;
}

.column-links-list {
   display: flex;
   flex-direction: column;
   gap: 10px;
}

.column-heading {
    font-size: 13px;
    font-weight: 600;
    text-transform: uppercase;
    color: var(--text-main, #262626); 
    margin: 0 0 14px 0;
    letter-spacing: 0.8px;
    border-bottom: 1px solid var(--border-color, #E5E5E5); 
    padding-bottom: 6px;
}
.mega-sub-link {
    text-decoration: none;
    color: var(--text-muted);
    font-size: 14px;
    font-weight: 500;
    transition: all 0.2s ease;
}
.mega-sub-link:hover {
    color: var(--brand-color, #E63946);
    padding-left: 4px;
}

@media (max-width: 1024px) {
    .mega-menu-grid-wrapper {
        grid-template-columns: repeat(3, 1fr); /* 4 se 3 column auto grid shift */
        gap: 25px;
    }
}

@media (max-width: 768px) {
    /* Mobile ke liye hum is horizontal navbar ko hidden karke side hamburger menu banate hain baad me */
    .nav-links-container {
        overflow-x: auto;
        justify-content: flex-start;
        padding: 10px;
    }
    .full-width-mega-dropdown {
        position: absolute;
        width: 100%;
    }
    .mega-menu-grid-wrapper {
        grid-template-columns: repeat(2, 1fr); /* Mobile layout grid scaling */
    }
}