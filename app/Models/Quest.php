<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Quest extends Model
{
    use HasUuids;

    protected $table = 'quest';
    protected $primaryKey = 'uuid';
    public $incrementing = false;
    protected $keyType = 'string';
    public $timestamps = false;

    protected $fillable = ['name', 'slug'];

    public function uniqueIds(): array
    {
        return ['uuid'];
    }

    public function tracks(): HasMany
    {
        return $this->hasMany(Track::class, 'quest_uuid', 'uuid');
    }

    public function nodes(): HasMany
    {
        return $this->hasMany(QuestNode::class, 'quest_uuid', 'uuid');
    }

    public function technologies(): BelongsToMany
    {
        return $this->belongsToMany(
            Tech::class,
            'quest_tech',
            'quest_uuid',
            'tech_slug',
            'uuid',
            'slug'
        );
    }
}

