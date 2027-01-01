@extends('layouts.app')

@section('title', 'Dashboard | Skillstack')

@section('content')
        <div class="dashboard">
                <aside class="tree-panel" id="learning-tree">
                        <h2 class="panel-title">Your learning path</h2>
                        <p class="tree-label">Learning tree</p>

                        <ul class="tree">
                                <li>
                                        <a href="#" class="is-active"><span class="tree-icon">🌱</span> Web Development</a>
                                        <ul>
                                                <li>
                                                        <a href="#"><span class="tree-icon">📁</span> Foundations</a>
                                                        <ul>
                                                                <li><a href="#"><span class="tree-icon">✓</span> HTML &amp; CSS</a></li>
                                                                <li><a href="#"><span class="tree-icon">●</span> JavaScript Basics</a></li>
                                                        </ul>
                                                </li>
                                                <li><a href="#"><span class="tree-icon">📁</span> Backend</a></li>
                                                <li><a href="#"><span class="tree-icon">🔒</span> Final project</a></li>
                                        </ul>
                                </li>
                                <li><a href="#"><span class="tree-icon">🌿</span> Design</a></li>
                                <li><a href="#"><span class="tree-icon">🌿</span> Data &amp; AI</a></li>
                        </ul>
                </aside>

                <section class="dashboard-content">
                        <div class="welcome">
                                <div>
                                        <p class="eyebrow">Your learning at a glance</p>
                                        <h1>Welcome {{ isset($user) && $user?->username ? ', ' . $user->username : '' }}!</h1>
                                        <p>Keep growing—your next learning milestone is within reach.</p>
                                </div>
                                <span class="date-label">{{ now()->format('l, M j') }}</span>
                        </div>

                        <form method="POST" action="{{ route('tech-selection.update') }}" id="tech-selector">
                                @csrf

                                <div class="tech-selector">
                                        @foreach ($techItems as $tech)
                                                @php($isSelected = $selectedTech->contains('slug', $tech->slug))

                                                <label class="tech-option {{ $isSelected ? 'is-selected' : '' }}">
                                                        <input
                                                                        type="checkbox"
                                                                        name="tech_slugs[]"
                                                                        value="{{ $tech->slug }}"
                                                                        @checked($isSelected)
                                                                        >

                                                                        <img
                                                                                        src="{{ asset('icons/' . $tech->slug . '.svg') }}"
                                                                                        alt=""
                                                                                        width="20"
                                                                                        height="20"
                                                                                        onerror="this.hidden = true"
                                                                                        >

                                                                                        <span>{{ $tech->name }}</span>
                                                </label>
                                        @endforeach
                                </div>

                                <button type="submit" class="tech-save-button">Save selections</button>

                                @if (session('status'))
                                        <p role="status">{{ session('status') }}</p>
                                @endif

                                @error('tech_slugs.*')
                                <p role="alert">{{ $message }}</p>
                        @enderror
                        </form>

                        <section class="quest-section" aria-labelledby="quest-heading">
                                <div class="panel-heading">
                                        <h2 id="quest-heading">Choose a quest</h2>
                                </div>

                                @if ($quests->isEmpty())
                                        <p class="quest-empty">
                                        No quests available for your selected tech.
                                        </p>
                                @else
                                        <ul class="quest-grid">
                                                @foreach ($quests as $quest)
                                                        <li>
                                                                <a
                                                                                class="quest-card"
                                                                                href="{{ route('quests.show', $quest->slug) }}"
                                                                                style="--quest-image: url('{{ asset('quest-images/' . $quest->slug . '.jpg') }}')"
                                                                                >
                                                                                <span class="quest-card__content">
                                                                                        <strong>{{ $quest->name }}</strong>
                                                                                        <span>Explore this quest</span>
                                                                                        <span class="quest-card__link">View quest →</span>
                                                                                </span>
                                                                </a>
                                                        </li>
                                                @endforeach
                                        </ul>
                                @endif
                        </section>


                        <div class="stats-grid">
                                <article class="stat-card">
                                        <div class="stat-card__top">
                                                <span class="stat-card__label">Learning streak</span>
                                                <span class="stat-card__icon">🔥</span>
                                        </div>
                                        <p class="stat-card__value">5 days</p>
                                        <p class="stat-card__note">Nice work. Keep it going!</p>
                                </article>

                                <article class="stat-card">
                                        <div class="stat-card__top">
                                                <span class="stat-card__label">Quests completed</span>
                                                <span class="stat-card__icon">✦</span>
                                        </div>
                                        <p class="stat-card__value">{{ $completedQuests  }}</p>
                                        <p class="stat-card__note">Across your learning paths</p>
                                </article>

                                <article class="stat-card">
                                        <div class="stat-card__top">
                                                <span class="stat-card__label">Class progress</span>
                                                <span class="stat-card__icon">↗</span>
                                        </div>
                                        <p class="stat-card__value">68%</p>
                                        <p class="stat-card__note">You’re making steady progress</p>
                                </article>
                        </div>

                        <div class="content-grid">
                                <section class="panel" id="assignments">
                                        <div class="panel-heading">
                                                <h2>Continue learning</h2>
                                                <a href="#">View all</a>
                                        </div>

                                        <div class="lesson-list">
                                                <a class="lesson" href="#">
                                                        <span class="lesson__icon">〈/〉</span>
                                                        <span class="lesson__info">
                                                                <strong>JavaScript Basics</strong>
                                                                <span>Web Development · 3 quests left</span>
                                                        </span>
                                                        <span class="lesson__arrow">→</span>
                                                </a>

                                                <a class="lesson" href="#">
                                                        <span class="lesson__icon">✎</span>
                                                        <span class="lesson__info">
                                                                <strong>Build your first interface</strong>
                                                                <span>Design · 20 min</span>
                                                        </span>
                                                        <span class="lesson__arrow">→</span>
                                                </a>
                                        </div>
                                </section>

                                <section class="panel">
                                        <div class="panel-heading">
                                                <h2>This week</h2>
                                                <span class="tree-icon">✧</span>
                                        </div>

                                        <p class="stat-card__label">Overall learning goal</p>
                                        <div class="progress-track" aria-label="68 percent complete">
                                                <span></span>
                                        </div>
                                        <div class="progress-caption">
                                                <span>68% complete</span>
                                                <span>4 of 6 quests</span>
                                        </div>

                                        <div class="goal-card">
                                                <strong>Small steps add up</strong>
                                                <p>Finish two more quests to complete this week’s learning goal.</p>
                                        </div>
                                </section>
                        </div>
                </section>
        </div>
@endsection

