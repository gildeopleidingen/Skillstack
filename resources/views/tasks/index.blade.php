@extends('layouts.app')

@section('title', 'Tasks')    

@section('content')
<h1 class="text-3xl font-bold text-blue-600">My Tasks</h1>

    <button id="hello-button" class="rounded bg-blue-600 px-4 py-2 text-white">
        Test js
    </button>
    <ul>
        @foreach ($tasks as $task)    
            <li>{{ $task->title }}</li>
        @endforeach                   
    </ul>
        @empty($tasks)                
            <p>No tasks found.</p>    
        @endempty

@endsection
