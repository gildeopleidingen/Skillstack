<!DOCTYPE html>
<html lang="en">
        <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1">
                <title>@yield('title', 'Skillstack')</title>
                @vite(['resources/css/app.css', 'resources/js/app.js'])
        </head>
        <body class="min-h-screen bg-slate-100 text-slate-900">
                <div class="min-h-screen grid place-items-center p-8">
                        <div class="flex flex-col items-center gap-6">
                                <h1 class="text-2xl font-semibold">
                                        Login
                                </h1>
                                @if (session('error'))
                                        <div class="bg-red-100 text-red-700 px-4 py-2 rounded">
                                                {{ session('error') }}
                                        </div>
                                @endif
                                <form>
                                        <button id="github-login-button" type="button"
                                                                         class="group rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#FFFFFF] dark:hover:bg-[#FFFFFF] hover:border-transparent font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5"
                                                                         >
                                                                         <svg
                                                                                         xmlns="http://www.w3.org/2000/svg"
                                                                                         width="24"
                                                                                         height="24"
                                                                                         viewBox="0 0 24 24"
                                                                                         fill="none"
                                                                                         stroke="currentColor"
                                                                                         strokeWidth="2"
                                                                                         strokeLinecap="round"
                                                                                         strokeLinejoin="round"
                                                                                         class="lucide lucide-github mr-3 h-5 w-5"
                                                                                         aria-hidden="true"
                                                                                         >
                                                                                         <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
                                                                                         <path d="M9 18c-4.51 2-5-2-7-2"></path>
                                                                         </svg>

                                                                         Continue with GitHub
                                        </button>
                                </form>
                        </div>
                </div>
        </body>
</html>
