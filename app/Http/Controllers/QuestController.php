<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class QuestController extends Controller
{
        //
        public function show(string $quest)
        {
                $quest = Quest::where('slug', $quest)->firstOrFail();

                return view('quests.show', compact('quest'));
        }
}
