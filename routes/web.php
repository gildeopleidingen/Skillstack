<?php

use Illuminate\Support\Facades\Route;
use App\Models\Task;

Route::get('/', function () {
    return view('welcome');
})->middleware('auth');

Route::get('/hello', function () {
    return "Hello World";
});

Route::get('/tasks', function () {
    $tasks = Task::orderBy('created_at', 'desc')->get();

    return view('tasks.index', ['tasks' => $tasks]);
})->middleware('auth');

Route::get('/flash-test', function () {
    return redirect('/login')->with('error', 'Flash messages work.');
});

require __DIR__ . '/login.php';
