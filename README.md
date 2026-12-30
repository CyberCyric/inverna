# Inverna

Aplicación de gestión patrimonial y planificación de inversiones a largo plazo.

## Estado de esta rama

- Primera interfaz en React/Inertia, con una identidad visual de hielo y celeste glaciar.
- Dashboard de ejemplo, navegación responsiva, cartera de ejemplo y glosario buscable.
- Asistente, operaciones y alertas son pantallas preparatorias. No generan recomendaciones ni guardan movimientos.
- Todos los importes y conversiones de moneda son ficticios. No existe integración de mercado ni de cuentas financieras.
- La autenticación y autorización, la persistencia privada, shadcn/ui y la PWA todavía están pendientes. No ingresar ni publicar datos reales en esta versión.

## Desarrollo local

Se requiere el entorno habitual de Laravel (PHP, Composer, Node y una base local). Copiar `.env.example` a `.env` solo si no existe; configurar la base y generar la clave de aplicación solo en una instalación inicial.

```shell
composer install
npm install
php artisan migrate
npm run build
composer run dev
```

Como alternativa, iniciar `php artisan serve --host=127.0.0.1 --port=8001` y `npm run dev` en dos terminales y acceder a `http://127.0.0.1:8001`.

Nunca versionar `.env`, claves de Laravel, tokens de proveedores ni extractos financieros. Las rutas de esta primera interfaz son públicas porque solo contienen datos de ejemplo.

## Verificaciones

```shell
npm run check
npm run types:check
php artisan test
```
