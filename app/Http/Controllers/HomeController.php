<?php
// app/Http/Controllers/HomeController.php
//
namespace App\Http\Controllers;

use Illuminate\Contracts\View\View;
use Illuminate\Support\Facades\Auth;

class HomeController extends Controller
{
        public function __invoke(): View
        {
                //                $user = request()->user();
                $user = Auth::user();
                // @TODO Load data

                $recentSubmissions = $user->submissions()
                                          ->with('assignment')
                                          ->latest('completed_at')
                                          ->limit(5)
                                          ->get();

                $completedQuests = $user->submissions()
                                        ->whereNotNull('completed_at')
                                        ->count();

                $selectedTechSlugs = $user->selectedTechnologies()
                                          ->pluck('tech.slug');

                $quests = \App\Models\Quest::query()
                        ->whereHas('technologies', function ($query) use ($selectedTechSlugs) {
                                $query->whereIn('tech.slug', $selectedTechSlugs);
                        })
                        ->orderBy('name')
                        ->get(['uuid', 'name', 'slug']);

                $techItems = \App\Models\Tech::query()->orderBy('name')->get();
                $selectedTech = $user->selectedTechnologies()
                                       ->get();


                return view('home', [
                        'user' => $user,
                        'completedQuests' => $completedQuests,
                        'recentSubmissions' => $recentSubmissions,
                        'quests' => $quests,
                        'techItems' => $techItems,
                        'selectedTech' => $selectedTech,
                ]);
        }
}
