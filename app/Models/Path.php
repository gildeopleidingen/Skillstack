<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Path extends Model
{
    use HasUuids;

    protected $table = 'path';
    protected $primaryKey = 'uuid';
    public $incrementing = false;
    protected $keyType = 'string';
    public $timestamps = false;

    protected $fillable = ['order', 'track_uuid', 'assignment_uuid'];

    protected function casts(): array
    {
        return ['order' => 'integer'];
    }

    public function uniqueIds(): array
    {
        return ['uuid'];
    }

    public function track(): BelongsTo
    {
        return $this->belongsTo(Track::class, 'track_uuid', 'uuid');
    }

    public function assignment(): BelongsTo
    {
        return $this->belongsTo(Assignment::class, 'assignment_uuid', 'uuid');
    }
}

