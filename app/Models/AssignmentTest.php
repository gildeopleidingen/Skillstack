<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class AssignmentTest extends Model
{
    use HasUuids;

    protected $table = 'assignment_test';
    protected $primaryKey = 'uuid';
    public $incrementing = false;
    protected $keyType = 'string';
    public $timestamps = false;

    protected $fillable = ['assignment_uuid', 'name', 'code'];

    public function uniqueIds(): array
    {
        return ['uuid'];
    }

    public function assignment(): BelongsTo
    {
        return $this->belongsTo(Assignment::class, 'assignment_uuid', 'uuid');
    }
}

