<header class="site-header">
    <div class="site-header__inner">
        <a class="site-logo" href="{{ url('/') }}" aria-label="Skillstack home">
            <img class="site-logo__light" src="{{ asset('logo_big.png') }}" alt="Skillstack">
            <img class="site-logo__dark" src="{{ asset('logo_big_dark.png') }}" alt="Skillstack">
        </a>

        <nav class="top-nav" aria-label="Main navigation">
            <a href="{{ url('/') }}" aria-current="page">Dashboard</a>
            <a href="#learning-tree">My learning</a>
            <a href="#assignments">Assignments</a>
        </nav>

        <label>
            <span class="visually-hidden">Color theme</span>
            <select class="theme-select" id="theme-select" aria-label="Color theme">
                <option value="system">System</option>
                <option value="light">Light</option>
                <option value="dark">Dark</option>
            </select>
        </label>
    </div>
</header>

<script>
    (() => {
        const root = document.documentElement;
        const selector = document.getElementById('theme-select');
        if (!selector) return;

        const savedTheme = localStorage.getItem('skillstack-theme') || 'system';
        root.dataset.theme = savedTheme;
        selector.value = savedTheme;

        selector.addEventListener('change', () => {
            root.dataset.theme = selector.value;
            localStorage.setItem('skillstack-theme', selector.value);
        });
    })();
</script>

