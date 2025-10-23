// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    css: ['~/assets/css/main.css'],
    modules: ['@nuxt/eslint', '@nuxt/ui', 'nuxt-auth-utils'],
    compatibilityDate: '2025-07-15',
    devtools: { enabled: true },
    app: {
        head: {
            title: 'The Blogs',
        },
    },
    // devServer: {
    //     port: 3111,
    // },
    ui: {
        theme: {
            // colors: [
            //     'primary',
            //     'secondary',
            //     'tertiary',
            //     'info',
            //     'success',
            //     'warning',
            //     'error',
            // ],
        },
    },
    runtimeConfig: {
        oauth: {
            github: {
                clientId: process.env.NUXT_OAUTH_GITHUB_CLIENT_ID,
                clientSecret: process.env.NUXT_OAUTH_GITHUB_CLIENT_SECRET,
                redirectURL:
                    process.env.NUXT_OAUTH_GITHUB_REDIRECT_URL ||
                    'http://localhost:3000/oauth/github',
            },
        },
        public: {
            oauthBaseUrl: process.env.NUXT_OAUTH_BASE_URL,
        },
        session: {
            password: '',
            name: 'nau-session',
            cookie: {
                maxAge: 60 * 60 * 24 * 7, // 7 days
            },
        },
    },
})
