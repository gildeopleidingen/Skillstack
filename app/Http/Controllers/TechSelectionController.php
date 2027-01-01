<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use App\Model\Tech;
use Illuminate\Support\Facades\Log;

class TechSelectionController extends Controller
{
        // Update
        public function update(Request $request): RedirectResponse
        {
                // Debug incoming request
                Log::debug('Tech selection: Incoming request', [
                        'tech_slugs' => $request->input('tech_slugs'),
                        'user_id' => $request->user()->id,
                ]);
                $validated = $request->validate([
                        "tech_slugs" => ['sometimes', 'array'],
                        "tech_slugs.*" => ['string', 'distinct', 'exists:tech,slug'],
                ]);

                $request->user()
                        ->selectedTechnologies()
                        ->sync($validated['tech_slugs'] ?? []);


                // Debug successful sync
                Log::debug('Tech selection: Sync completed', [
                        'user_id' => $request->user()->id,
                        'selected_slugs' => $validated['tech_slugs'] ?? [],
                ]);

                return back()->with('status', 'Technology selections saved.');

        }
}
