<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class SkillstackSeeder extends Seeder
{
    public function run(): void
    {
        DB::transaction(function () {
            $tech = [
                ['slug' => 'python', 'name' => 'Python'],
                ['slug' => 'cpp', 'name' => 'C++'],
                ['slug' => 'javascript', 'name' => 'JavaScript'],
                ['slug' => 'typescript', 'name' => 'TypeScript'],
                ['slug' => 'Programming Fundamentals', 'name' => 'Programming Fundamentals'],
            ];

            foreach ($tech as $row) {
                DB::table('tech')->updateOrInsert(
                    ['slug' => $row['slug']],
                    ['name' => $row['name']]
                );
            }

            $assignments = [
                [
                    'uuid' => '01a1c5e3-1289-751b-9245-7729380c79f9',
                    'title' => 'Hello World',
                    'slug' => 'hello-world',
                    'description' => 'Tell the world you are about to code',
                    'icon' => 'PhotoURL',
                    'assignment_type' => 'learning',
                    'tech_slug' => null,
                    'version' => 1,
                ],
                [
                    'uuid' => '01a1c5e3-1289-751b-9245-7729380c79d9',
                    'title' => 'Hello World C++',
                    'slug' => 'hello-world-cpp',
                    'description' => 'Tell the world you are about to code C++',
                    'icon' => 'PhotoURL',
                    'assignment_type' => 'learning',
                    'tech_slug' => 'cpp',
                    'version' => 1,
                ],
                [
                    'uuid' => '01a1c5e3-1289-751b-9245-7729380c79d8',
                    'title' => 'A1Z26 Cipher',
                    'slug' => 'a1z26-cipher',
                    'description' => 'Program this cipher and learn about parsing, in Python',
                    'icon' => 'PhotoURL',
                    'assignment_type' => 'exercise',
                    'tech_slug' => 'python',
                    'version' => 1,
                ],
                [
                    'uuid' => '01a1c5e3-1289-751b-9245-7729380c79aa',
                    'title' => 'Password Vault',
                    'slug' => 'password-vault',
                    'description' => 'Keep passwords safe by creating a safe login functionality',
                    'icon' => 'PhotoURL',
                    'assignment_type' => 'problem',
                    'tech_slug' => null,
                    'version' => 1,
                ],
            ];

            foreach ($assignments as $row) {
                DB::table('assignment')->updateOrInsert(
                    ['uuid' => $row['uuid']],
                    $row
                );
            }

            $assignmentTests = [
                [
                    'uuid' => '08a1c5e3-1289-751b-9245-7729380c79aa',
                    'assignment_uuid' => '01a1c5e3-1289-751b-9245-7729380c79d9',
                    'name' => 'Printed Hello World',
                    'code' => 'INSERT UNIT TEST CODE HERE',
                ],
                [
                    'uuid' => '08a1c5e3-1289-751b-9245-7729380c79ab',
                    'assignment_uuid' => '01a1c5e3-1289-751b-9245-7729380c79d9',
                    'name' => 'Filled in name printed',
                    'code' => 'INSERT UNIT TEST CODE HERE',
                ],
                [
                    'uuid' => '08a1c5e3-1289-751b-9245-7729380c79ac',
                    'assignment_uuid' => '01a1c5e3-1289-751b-9245-7729380c79d9',
                    'name' => 'Input filters remove whitespace',
                    'code' => 'INSERT UNIT TEST CODE HERE',
                ],
            ];

            foreach ($assignmentTests as $row) {
                DB::table('assignment_test')->updateOrInsert(
                    ['uuid' => $row['uuid']],
                    $row
                );
            }

            $quests = [
                [
                    'uuid' => 'e1a1c5e3-1289-751b-9245-7729380c79f8',
                    'name' => 'Hello programmer quest',
                    'slug' => 'hello-programmer',
                ],
                [
                    'uuid' => 'e1a1c5e3-1289-751b-9245-7729380c79f7',
                    'name' => 'Python foundations',
                    'slug' => 'python-foundations',
                ],
                [
                    'uuid' => 'e1a1c5e3-1289-751b-9245-7729380c79f6',
                    'name' => 'JavaScript essentials',
                    'slug' => 'javascript-essentials',
                ],
                [
                    'uuid' => 'e1a1c5e3-1289-751b-9245-7729380c79f5',
                    'name' => 'Modern web with TypeScript',
                    'slug' => 'typescript-web',
                ],
                [
                    'uuid' => 'e1a1c5e3-1289-751b-9245-7729380c79f4',
                    'name' => 'Programming fundamentals',
                    'slug' => 'programming-fundamentals',
                ],
            ];

            foreach ($quests as $row) {
                DB::table('quest')->updateOrInsert(
                    ['uuid' => $row['uuid']],
                    $row
                );
            }

            $questTech = [
                ['quest_uuid' => 'e1a1c5e3-1289-751b-9245-7729380c79f8', 'tech_slug' => 'python'],
                ['quest_uuid' => 'e1a1c5e3-1289-751b-9245-7729380c79f8', 'tech_slug' => 'cpp'],
                ['quest_uuid' => 'e1a1c5e3-1289-751b-9245-7729380c79f7', 'tech_slug' => 'python'],
                ['quest_uuid' => 'e1a1c5e3-1289-751b-9245-7729380c79f6', 'tech_slug' => 'javascript'],
                ['quest_uuid' => 'e1a1c5e3-1289-751b-9245-7729380c79f5', 'tech_slug' => 'javascript'],
                ['quest_uuid' => 'e1a1c5e3-1289-751b-9245-7729380c79f5', 'tech_slug' => 'typescript'],
                ['quest_uuid' => 'e1a1c5e3-1289-751b-9245-7729380c79f4', 'tech_slug' => 'Programming Fundamentals'],
            ];

            foreach ($questTech as $row) {
                DB::table('quest_tech')->updateOrInsert(
                    [
                        'quest_uuid' => $row['quest_uuid'],
                        'tech_slug' => $row['tech_slug'],
                    ],
                    $row
                );
            }

            $questNodes = [
                ['uuid' => 'a2a1c5e3-1289-751b-9245-7729380c7901', 'quest_uuid' => 'e1a1c5e3-1289-751b-9245-7729380c79f8', 'parent_uuid' => null, 'position' => 1, 'node_type' => 'section', 'title' => 'Getting started', 'assignment_uuid' => null],
                ['uuid' => 'a2a1c5e3-1289-751b-9245-7729380c7902', 'quest_uuid' => 'e1a1c5e3-1289-751b-9245-7729380c79f8', 'parent_uuid' => 'a2a1c5e3-1289-751b-9245-7729380c7901', 'position' => 1, 'node_type' => 'lesson', 'title' => 'What is programming?', 'assignment_uuid' => null],
                ['uuid' => 'a2a1c5e3-1289-751b-9245-7729380c7903', 'quest_uuid' => 'e1a1c5e3-1289-751b-9245-7729380c79f8', 'parent_uuid' => 'a2a1c5e3-1289-751b-9245-7729380c7901', 'position' => 2, 'node_type' => 'assignment', 'title' => 'Say hello to the world', 'assignment_uuid' => '01a1c5e3-1289-751b-9245-7729380c79f9'],
                ['uuid' => 'a2a1c5e3-1289-751b-9245-7729380c7904', 'quest_uuid' => 'e1a1c5e3-1289-751b-9245-7729380c79f8', 'parent_uuid' => null, 'position' => 2, 'node_type' => 'section', 'title' => 'Core concepts', 'assignment_uuid' => null],
                ['uuid' => 'a2a1c5e3-1289-751b-9245-7729380c7905', 'quest_uuid' => 'e1a1c5e3-1289-751b-9245-7729380c79f8', 'parent_uuid' => 'a2a1c5e3-1289-751b-9245-7729380c7904', 'position' => 1, 'node_type' => 'section', 'title' => 'Working with strings', 'assignment_uuid' => null],
                ['uuid' => 'a2a1c5e3-1289-751b-9245-7729380c7906', 'quest_uuid' => 'e1a1c5e3-1289-751b-9245-7729380c79f8', 'parent_uuid' => 'a2a1c5e3-1289-751b-9245-7729380c7905', 'position' => 1, 'node_type' => 'assignment', 'title' => 'Build an A1Z26 cipher', 'assignment_uuid' => '01a1c5e3-1289-751b-9245-7729380c79d8'],
                ['uuid' => 'a2a1c5e3-1289-751b-9245-7729380c7907', 'quest_uuid' => 'e1a1c5e3-1289-751b-9245-7729380c79f8', 'parent_uuid' => 'a2a1c5e3-1289-751b-9245-7729380c7904', 'position' => 2, 'node_type' => 'assignment', 'title' => 'Print Hello World in C++', 'assignment_uuid' => '01a1c5e3-1289-751b-9245-7729380c79d9'],
                ['uuid' => 'a2a1c5e3-1289-751b-9245-7729380c7908', 'quest_uuid' => 'e1a1c5e3-1289-751b-9245-7729380c79f8', 'parent_uuid' => null, 'position' => 3, 'node_type' => 'section', 'title' => 'Final challenge', 'assignment_uuid' => null],
                ['uuid' => 'a2a1c5e3-1289-751b-9245-7729380c7909', 'quest_uuid' => 'e1a1c5e3-1289-751b-9245-7729380c79f8', 'parent_uuid' => 'a2a1c5e3-1289-751b-9245-7729380c7908', 'position' => 1, 'node_type' => 'assignment', 'title' => 'Build a password vault', 'assignment_uuid' => '01a1c5e3-1289-751b-9245-7729380c79aa'],
                ['uuid' => 'a2a1c5e3-1289-751b-9245-7729380c7910', 'quest_uuid' => 'e1a1c5e3-1289-751b-9245-7729380c79f7', 'parent_uuid' => null, 'position' => 1, 'node_type' => 'section', 'title' => 'Start here', 'assignment_uuid' => null],
                ['uuid' => 'a2a1c5e3-1289-751b-9245-7729380c7911', 'quest_uuid' => 'e1a1c5e3-1289-751b-9245-7729380c79f7', 'parent_uuid' => 'a2a1c5e3-1289-751b-9245-7729380c7910', 'position' => 1, 'node_type' => 'assignment', 'title' => 'Say hello to the world', 'assignment_uuid' => '01a1c5e3-1289-751b-9245-7729380c79f9'],
                ['uuid' => 'a2a1c5e3-1289-751b-9245-7729380c7912', 'quest_uuid' => 'e1a1c5e3-1289-751b-9245-7729380c79f7', 'parent_uuid' => null, 'position' => 2, 'node_type' => 'section', 'title' => 'Text processing', 'assignment_uuid' => null],
                ['uuid' => 'a2a1c5e3-1289-751b-9245-7729380c7913', 'quest_uuid' => 'e1a1c5e3-1289-751b-9245-7729380c79f7', 'parent_uuid' => 'a2a1c5e3-1289-751b-9245-7729380c7912', 'position' => 1, 'node_type' => 'assignment', 'title' => 'Build an A1Z26 cipher', 'assignment_uuid' => '01a1c5e3-1289-751b-9245-7729380c79d8'],
            ];

            foreach ($questNodes as $row) {
                DB::table('quest_node')->updateOrInsert(
                    ['uuid' => $row['uuid']],
                    $row
                );
            }

            $tracks = [
                ['uuid' => 'e1a1c5e2-1289-751b-9245-7729380c79f8', 'name' => 'Hello programmer lvl1', 'quest_uuid' => 'e1a1c5e3-1289-751b-9245-7729380c79f8', 'order' => 1],
                ['uuid' => 'e1a1c5e2-1289-751b-9245-7729380c79f9', 'name' => 'Hello programmer lvl2', 'quest_uuid' => 'e1a1c5e3-1289-751b-9245-7729380c79f8', 'order' => 2],
            ];

            foreach ($tracks as $row) {
                DB::table('track')->updateOrInsert(
                    ['uuid' => $row['uuid']],
                    $row
                );
            }

            $paths = [
                ['uuid' => 'c4a1c5e2-1289-751b-9245-7729380c79f9', 'track_uuid' => 'e1a1c5e2-1289-751b-9245-7729380c79f8', 'assignment_uuid' => '01a1c5e3-1289-751b-9245-7729380c79d9', 'order' => 1],
                ['uuid' => 'c4a1c5e2-1289-751b-9245-7729380c79f8', 'track_uuid' => 'e1a1c5e2-1289-751b-9245-7729380c79f8', 'assignment_uuid' => '01a1c5e3-1289-751b-9245-7729380c79d8', 'order' => 2],
            ];

            foreach ($paths as $row) {
                DB::table('path')->updateOrInsert(
                    ['uuid' => $row['uuid']],
                    $row
                );
            }
        });
    }
}

