<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>@yield('title', 'Skillstack')</title>
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body class="min-h-screen bg-slate-100 text-slate-900">
    <header class="bg-blue-700 text-white">
        <div class="mx-auto max-w-3xl px-4 py-5">
            <a href="/tasks" class="text-xl font-bold">Skillstack</a>
        </div>
    </header>

    <main class="mx-auto max-w-3xl px-4 py-8">
        @yield('content')
    </main>

    <footer class="mt-12 border-t border-slate-300 py-5 text-center text-sm text-slate-600">
        © {{ date('Y') }} Skillstack
    </footer>
</body>
</html>
