<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Assignment extends Model
{
    use HasUuids;

    protected $table = 'assignment';
    protected $primaryKey = 'uuid';
    public $incrementing = false;
    protected $keyType = 'string';
    public $timestamps = false;

    protected $fillable = [
        'title', 'slug', 'description', 'icon',
        'assignment_type', 'tech_slug', 'version',
    ];

    protected function casts(): array
    {
        return ['version' => 'integer'];
    }

    public function uniqueIds(): array
    {
        return ['uuid'];
    }

    public function tech(): BelongsTo
    {
        return $this->belongsTo(Tech::class, 'tech_slug', 'slug');
    }

    public function submissions(): HasMany
    {
        return $this->hasMany(Submission::class, 'assignment_uuid', 'uuid');
    }

    public function tests(): HasMany
    {
        return $this->hasMany(AssignmentTest::class, 'assignment_uuid', 'uuid');
    }

    public function paths(): HasMany
    {
        return $this->hasMany(Path::class, 'assignment_uuid', 'uuid');
    }

    public function questNodes(): HasMany
    {
        return $this->hasMany(QuestNode::class, 'assignment_uuid', 'uuid');
    }
}

