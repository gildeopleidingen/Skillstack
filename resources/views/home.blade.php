<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Skillstack</title>
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body>
    <header class="site-header">
        <a class="logo" href="/">Skillstack</a>
        <button id="theme-toggle" type="button" aria-label="Toggle theme">Toggle theme</button>
    </header>

    <main class="container">
        <h1>Welcome to Skillstack</h1>
    </main>

    <script type="module" src="{{ Vite::asset('resources/js/app.js') }}"></script>
</body>
</html>
