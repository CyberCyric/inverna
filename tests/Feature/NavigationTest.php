<?php

use Inertia\Testing\AssertableInertia as Assert;

test('demonstration pages render the correct section', function (string $path, string $section) {
    $this->withoutVite();

    $this->get($path)
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('dashboard')
            ->where('section', $section));
})->with([
    ['/', 'inicio'],
    ['/cartera', 'cartera'],
    ['/asistente', 'asistente'],
    ['/operaciones', 'operaciones'],
    ['/mas', 'mas'],
    ['/glosario', 'glosario'],
    ['/alertas', 'alertas'],
]);
