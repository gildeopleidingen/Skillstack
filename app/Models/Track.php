<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Track extends Model
{
    use HasUuids;

    protected $table = 'track';
    protected $primaryKey = 'uuid';
    public $incrementing = false;
    protected $keyType = 'string';
    public $timestamps = false;

    protected $fillable = ['order', 'name', 'quest_uuid'];

    protected function casts(): array
    {
        return ['order' => 'integer'];
    }

    public function uniqueIds(): array
    {
        return ['uuid'];
    }

    public function quest(): BelongsTo
    {
        return $this->belongsTo(Quest::class, 'quest_uuid', 'uuid');
    }

    public function paths(): HasMany
    {
        return $this->hasMany(Path::class, 'track_uuid', 'uuid');
    }
}

