<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
        /**
         * Run the migrations.
         */
        public function up(): void
        {
                Schema::table('users', function (Blueprint $table) {
                        $table->string('username')->nullable()->unique();
                        $table->string('avatar_url')->nullable();
                        $table->string('company')->nullable();
                        $table->string('location')->nullable();
                });
                
                Schema::create('tech', function (Blueprint $table) {
                        $table->string('slug')->primary();
                        $table->string('name');
                });

                Schema::create('assignment', function (Blueprint $table) {
                        $table->uuid('uuid')->primary();
                        $table->string('title');
                        $table->string('slug')->unique();
                        $table->text('description');
                        $table->string('icon');
                        $table->string('assignment_type');
                        $table->string('tech_slug')->nullable();
                        $table->integer('version')->default(1);

                        $table->foreign('tech_slug')
                              ->references('slug')->on('tech');
                });

                Schema::create('quest', function (Blueprint $table) {
                        $table->uuid('uuid')->primary();
                        $table->string('name');
                        $table->string('slug');
                });

                Schema::create('submission', function (Blueprint $table) {
                        $table->uuid('uuid')->primary();
                        $table->integer('user_id');
                        $table->uuid('assignment_uuid');
                        $table->text('submitted_code');
                        $table->timestamp('completed_at', 0)->nullable();
                        $table->text('result')->nullable();
                        $table->integer('score')->nullable();

                        $table->foreign('user_id')
                              ->references('github_id')->on('users');

                        $table->foreign('assignment_uuid')
                              ->references('uuid')->on('assignment');
                });

                Schema::create('assignment_test', function (Blueprint $table) {
                        $table->uuid('uuid')->primary();
                        $table->uuid('assignment_uuid');
                        $table->string('name');
                        $table->text('code');

                        $table->foreign('assignment_uuid')
                              ->references('uuid')->on('assignment');
                });

                Schema::create('track', function (Blueprint $table) {
                        $table->uuid('uuid')->primary();
                        $table->integer('order');
                        $table->string('name');
                        $table->uuid('quest_uuid');

                        $table->foreign('quest_uuid')
                              ->references('uuid')->on('quest');
                });

                Schema::create('path', function (Blueprint $table) {
                        $table->uuid('uuid')->primary();
                        $table->integer('order');
                        $table->uuid('track_uuid');
                        $table->uuid('assignment_uuid');

                        $table->foreign('track_uuid')
                              ->references('uuid')->on('track');

                        $table->foreign('assignment_uuid')
                              ->references('uuid')->on('assignment');
                });

                Schema::create('quest_node', function (Blueprint $table) {
                        $table->uuid('uuid')->primary();
                        $table->uuid('quest_uuid');
                        $table->uuid('parent_uuid')->nullable();
                        $table->integer('position');
                        $table->string('node_type');
                        $table->string('title');
                        $table->uuid('assignment_uuid')->nullable();

                        // Needed as the referenced key for the composite parent FK.
                        $table->unique(['uuid', 'quest_uuid']);

                        $table->foreign('quest_uuid')
                              ->references('uuid')->on('quest')
                              ->cascadeOnDelete();

                        $table->foreign(['parent_uuid', 'quest_uuid'])
                              ->references(['uuid', 'quest_uuid'])->on('quest_node')
                              ->cascadeOnDelete();

                        $table->foreign('assignment_uuid')
                              ->references('uuid')->on('assignment');

                        $table->index(['quest_uuid', 'parent_uuid', 'position']);
                });

                Schema::create('quest_tech', function (Blueprint $table) {
                        $table->uuid('quest_uuid');
                        $table->string('tech_slug');

                        $table->primary(['quest_uuid', 'tech_slug']);

                        $table->foreign('quest_uuid')
                              ->references('uuid')->on('quest');

                        $table->foreign('tech_slug')
                              ->references('slug')->on('tech')
                              ->cascadeOnDelete();
                });

                Schema::create('user_tech_selection', function (Blueprint $table) {
                        $table->integer('user_github_id');
                        $table->string('tech_slug');

                        $table->primary(['user_github_id', 'tech_slug']);

                        $table->foreign('user_github_id')
                              ->references('github_id')->on('users')
                              ->cascadeOnDelete();

                        $table->foreign('tech_slug')
                              ->references('slug')->on('tech')
                              ->cascadeOnDelete();
                });
        }

        /**
         * Reverse the migrations.
         */
        public function down(): void
        {
                Schema::dropIfExists('user_tech_selection');
                Schema::dropIfExists('quest_tech');
                Schema::dropIfExists('quest_node');
                Schema::dropIfExists('path');
                Schema::dropIfExists('track');
                Schema::dropIfExists('assignment_test');
                Schema::dropIfExists('submission');
                Schema::dropIfExists('quest');
                Schema::dropIfExists('assignment');
                Schema::dropIfExists('tech');
                Schema::table('users', function (Blueprint $table) {
                        $table->dropUnique(['username']);
                        $table->dropColumn([
                                'username',
                                'avatar_url',
                                'company',
                                'location',
                        ]);
                });
        }
};
