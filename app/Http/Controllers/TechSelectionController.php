<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use App\Model\Tech;

class TechSelectionController extends Controller
{
        // Update
        public function update(Request $request): RedirectResponse
        {
                $validated = $request->validate([
                        "tech_slugs" => ['sometimes', 'array'],
                        "tech_slugs." => ['string', 'distinct', 'exists:tech,slug'],
                ]);

                $request->user()
                        ->selectedTechnologies()
                        ->sync($validated['tech_slugs'] ?? []);

                return back()->with('status', 'Technology selections saved.');
        
        }
}
