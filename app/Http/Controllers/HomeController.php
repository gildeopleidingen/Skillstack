<?php
// app/Http/Controllers/HomeController.php
//
namespace App\Http\Controllers;

use Illuminate\Contracts\View\View;


class HomeController extends Controller
{
        public function __invoke(): View
        {
                $user = request()->user();
                // @TODO Load data


                return view('home', [
                        'user' => $user
                ]);
        }
}
