<?php
use Illuminate\Support\Facades\Route;
use App\Models\Task;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\TechSelectionController;

Route::get('/', HomeController::class)
        ->middleware('auth')
        ->name('home');

// Example
Route::get('/tasks', function () {
    $tasks = Task::orderBy('created_at', 'desc')->get();

    return view('tasks.index', ['tasks' => $tasks]);
})->middleware('auth');

// Example and flash(error) test
Route::get('/flash-test', function () {
    return redirect('/login')->with('error', 'Flash messages work.');
});

Route::get('/quests/{quest}', [QuestController::class, 'show'])
    ->name('quests.show');

Route::middleware('auth')->post('/tech-selection',
        [TechSelectionController::class, 'update'])
        ->name('tech-selection.update');

require __DIR__ . '/login.php';
