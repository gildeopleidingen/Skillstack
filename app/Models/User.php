<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;


#[Fillable(['name', 'email', 'password', 'github_id', 'username', 'company', 'avatar_url'])]
#[Hidden(['password', 'remember_token'])]
class User extends Authenticatable
{
        /** @use HasFactory<UserFactory> */
        use HasFactory, Notifiable;

        /**
         * Get the attributes that should be cast.
         *
         * @return array<string, string>
         */
        protected function casts(): array
        {
                return [
                        'name' => 'string',
                        'email' => 'string',
                        'username' => 'string',
                        'company' => 'string',
                        'avatar_url' => 'string',
                        'github_id' => 'integer',
                        'email_verified_at' => 'datetime',
                        'password' => 'hashed',
                ];
        }

        public function submissions(): HasMany
        {
                return $this->hasMany(Submission::class, 'user_id', 'github_id');
        }

        public function selectedTechnologies(): BelongsToMany
        {
                return $this->belongsToMany(
                        Tech::class,
                        'user_tech_selection',
                        'user_github_id',
                        'tech_slug',
                        'github_id',
                        'slug'
                );
        }
}
