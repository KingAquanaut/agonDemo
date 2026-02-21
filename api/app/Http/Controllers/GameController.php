<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Game;

// This controller handles game-related API endpoints. Currently, it only has an index method to list active games,
// but it can be expanded with more functionality as needed.
class GameController extends Controller
{
    public function index(Request $request)
{
    $games = \App\Models\Game::query()
        ->where('status', 'active')
        ->where('starts_at', '>=', now()->subHours(2))
        ->withCount('players')
        ->with('creator:id,name,email')
        ->orderBy('starts_at')
        ->limit(50)
        ->get();

    return response()->json($games);
}

public function store(Request $request)
{
    $data = $request->validate([
        'sport' => ['required', 'string', 'max:50'],
        'title' => ['required', 'string', 'max:120'],
        'location' => ['required', 'string', 'max:255'],
        'starts_at' => ['required', 'date'],
        'max_players' => ['required', 'integer', 'min:2', 'max:200'],
    ]);

    $game = Game::create([
        'creator_user_id' => $request->user()->id,
        'sport' => $data['sport'],
        'title' => $data['title'],
        'location' => $data['location'],
        'starts_at' => $data['starts_at'],
        'max_players' => $data['max_players'],
        'status' => 'active',
    ]);

    // Optional: auto-join the creator
    $game->players()->syncWithoutDetaching([$request->user()->id]);

    return response()->json(
        $game->loadCount('players')->load('creator:id,name,email'),
        201
    );
}
}
