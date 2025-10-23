export default defineAppConfig({
    ui: {
        // colors: {
        //     primary: 'blue',
        //     secondary: 'purple',
        //     tertiary: 'rose',
        // },
        blogPosts: {
            base: 'flex flex-col gap-5 lg:gap-y-5',
            variants: {
                orientation: {
                    horizontal: 'sm:grid sm:grid-cols-2 lg:grid-cols-3',
                    vertical: '',
                },
            },
        },
        input: {
            slots: {
                root: 'relative inline-flex items-center w-full',
                base: [
                    'rounded-md border-0 appearance-none placeholder:text-dimmed focus:outline-none disabled:cursor-not-allowed disabled:opacity-75',
                    'transition-colors',
                ],
            },
        },
    },
})
