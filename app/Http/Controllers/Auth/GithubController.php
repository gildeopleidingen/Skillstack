<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Laravel\Socialite\Facades\Socialite;
use App\Models\User;

class GithubController extends Controller
{
        public function redirect()
        {
                try {
                        return Socialite::driver('github')->redirect();
                } catch (\Throwable $th) {

                        report($th); // Log the error for debugging purposes
                        $message = app()->isLocal() ? $th->getMessage() : 'An error occurred while trying to initiate GitHub login.';
                        return redirect('/login')->with('error', $message);
                }
        }

        public function callback()
        {
                try {
                        $githubUser = Socialite::driver('github')->user();

                        $user = User::updateOrCreate(
                                ['github_id' => $githubUser->getId()],
                                [
                                        'name' => $githubUser->getName() ?: $githubUser->getNickname(),
                                        'email' => $githubUser->getEmail(),
                                ]
                        );

                        Auth::login($user);

                        return redirect('/tasks');
                } catch (\Throwable $th) {
                        report($th); // Log the error for debugging purposes    
                        $message = app()->isLocal() ? $th->getMessage() : 'An error occurred while trying to log in with GitHub.';
                        return redirect('/login')->with('error', $message);
                }
        }
}
