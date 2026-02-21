<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

// This model represents a game that users can create and join. It has a many-to-many relationship with users (players) and a
// belongs-to relationship with the creator (also a user).
class Game extends Model
{
    protected $fillable = [
        'creator_user_id','sport','title','location','starts_at','max_players','status','cancelled_at'
    ];

    protected $casts = [
        'starts_at' => 'datetime',
        'cancelled_at' => 'datetime',
    ];

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'creator_user_id');
    }

    public function players(): BelongsToMany
    {
        return $this->belongsToMany(User::class)->withTimestamps();
    }
}
