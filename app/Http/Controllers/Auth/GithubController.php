<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Laravel\Socialite\Facades\Socialite;
use App\Models\User;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Log;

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

                        Log::debug(print_r($githubUser, true));

                        $company = $githubUser->user['company'] ?? null;
                        $avatar_url = $githubUser->user['avatar_url'] ?? null;

                        // Add a random password as GitHub does not provide a password
                        $password = Str::random(40);
                        $user = User::updateOrCreate(
                                ['github_id' => $githubUser->getId()],
                                [
                                        'company' => $company ?? "",
                                        'avatar_url' => $avatar_url, 
                                        'name' => $githubUser->getName() ?: $githubUser->getNickname(),
                                        'email' => $githubUser->getEmail(),
                                        'password' => bcrypt($password),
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
