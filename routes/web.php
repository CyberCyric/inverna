<?php

use Illuminate\Support\Facades\Route;

// Public demonstration only. All data is synthetic; authenticated access
// and private account data will be introduced separately.
Route::inertia('/', 'dashboard', ['section' => 'inicio'])->name('home');
Route::inertia('/cartera', 'dashboard', ['section' => 'cartera'])->name('portfolio');
Route::inertia('/asistente', 'dashboard', ['section' => 'asistente'])->name('assistant');
Route::inertia('/operaciones', 'dashboard', ['section' => 'operaciones'])->name('operations');
Route::inertia('/mas', 'dashboard', ['section' => 'mas'])->name('more');
Route::inertia('/glosario', 'dashboard', ['section' => 'glosario'])->name('glossary');
Route::inertia('/alertas', 'dashboard', ['section' => 'alertas'])->name('alerts');
