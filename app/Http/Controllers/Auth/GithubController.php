<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Laravel\Socialite\Facades\Socialite;

class GithubController extends Controller
{
        public function redirect()
        {
                try {
                        return Socialite::driver('github')->redirect();
                } catch (\Throwable $th) {
                        return redirect('/login')->with('error', 'Failed to initiate GitHub login. Please try again.');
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
                        return redirect('/login')->with('error', 'Failed to login with GitHub. Please try again.');
                }
        }
}
