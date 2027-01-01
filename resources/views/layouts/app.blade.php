<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>@yield('title', 'Skillstack')</title>

    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body>
    <div class="page-shell">
        @include('partials.header')

        <main class="page-main">
            @yield('content')
        </main>

        @include('partials.footer')
    </div>
</body>
</html>
