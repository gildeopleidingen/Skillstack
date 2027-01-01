<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class QuestNode extends Model
{
    use HasUuids;

    protected $table = 'quest_node';
    protected $primaryKey = 'uuid';
    public $incrementing = false;
    protected $keyType = 'string';
    public $timestamps = false;

    protected $fillable = [
        'quest_uuid', 'parent_uuid', 'position',
        'node_type', 'title', 'assignment_uuid',
    ];

    protected function casts(): array
    {
        return ['position' => 'integer'];
    }

    public function uniqueIds(): array
    {
        return ['uuid'];
    }

    public function quest(): BelongsTo
    {
        return $this->belongsTo(Quest::class, 'quest_uuid', 'uuid');
    }

    public function parent(): BelongsTo
    {
        return $this->belongsTo(self::class, 'parent_uuid', 'uuid');
    }

    public function children(): HasMany
    {
        return $this->hasMany(self::class, 'parent_uuid', 'uuid');
    }

    public function assignment(): BelongsTo
    {
        return $this->belongsTo(Assignment::class, 'assignment_uuid', 'uuid');
    }
}

