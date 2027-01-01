<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Tech extends Model
{
    protected $table = 'tech';
    protected $primaryKey = 'slug';
    public $incrementing = false;
    protected $keyType = 'string';
    public $timestamps = false;

    public function assignments(): HasMany
    {
        return $this->hasMany(Assignment::class, 'tech_slug', 'slug');
    }

    public function quests(): BelongsToMany
    {
        return $this->belongsToMany(
            Quest::class,
            'quest_tech',
            'tech_slug',
            'quest_uuid',
            'slug',
            'uuid'
        );
    }

    public function users(): BelongsToMany
    {
        return $this->belongsToMany(
            User::class,
            'user_tech_selection',
            'tech_slug',
            'user_github_id',
            'slug',
            'github_id'
        );
    }
}

