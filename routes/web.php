<?php

use Illuminate\Support\Facades\Route;
use App\Models\Task;

Route::get('/', function () {
    return view('welcome');
});

Route::get('/hello', function () {
    return "Hello World";
});

Route::get('/tasks', function () {
    $tasks = Task::orderBy('created_at', 'desc')->get();

    return view('tasks.index', ['tasks' => $tasks]);
});

require __DIR__ . '/login.php';
