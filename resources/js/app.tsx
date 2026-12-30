import { createInertiaApp } from '@inertiajs/react';

const appName = 'Inverna';

void createInertiaApp({
    title: (title) => (title ? `${title} · ${appName}` : appName),
    progress: {
        color: '#17769f',
    },
});
