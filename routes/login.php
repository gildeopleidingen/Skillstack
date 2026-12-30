<?php

use Illuminate\Support\Facades\Route;

// Login Page
Route::get('/login', function() {
    return view('login.index');
});

// Github OAuth Redirect
Route::get('/auth/github/redirect', [GithubController::class, 'redirect']);
Route::Get('/auth/github/callback', [GithubController::class, 'callback']);


