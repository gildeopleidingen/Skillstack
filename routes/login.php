<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Auth\GithubController;

// Login Page
Route::get('/login', function() {
    return view('login.index');
})->name('login');

// Github OAuth Redirect
Route::get('/auth/github/redirect', [GithubController::class, 'redirect']);
Route::Get('/auth/github/callback', [GithubController::class, 'callback']);


