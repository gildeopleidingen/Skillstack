<!DOCTYPE html>

<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>iMy Tasks</title>
</head>
<body>
    <h1>Welcome to My Tasks</h1>      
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

