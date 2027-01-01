<?php
// app/Http/Controllers/HomeController.php
//
namespace App\Http\Controllers;

use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
        public function __invoke(): Response
        {
                $user = request()->user();

                // @TODO Load data


                return Inertia::render('Home', [
                        'user' => $user
                ]);
        }
}
