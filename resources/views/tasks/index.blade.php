<!DOCTYPE html>

<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Tasks</title>
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body>
    <h1 class="text-3xl font-bold text-blue-600">My Tasks</h1>
    <ul>
        @foreach ($tasks as $task)    
            <li>{{ $task->title }}</li>
        @endforeach                   
    </ul>
        @empty($tasks)                
            <p>No tasks found.</p>    
        @endempty
</body>
</html>

