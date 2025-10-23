export default defineOAuthGitHubEventHandler({
    config: {
        emailRequired: true,
    },
    async onSuccess(event, { user: userGithub, tokens }) {
        let [existingUser] = await user.existingUserByEmail(userGithub.email)

        if (!existingUser) {
            [existingUser] = await user.userRegister({
                name: userGithub.name,
                email: userGithub.email,
            })
        }

        const { id, name, ...githubData } = userGithub

        await setUserSession(event, {
            user: {
                id: existingUser.id,
                name: existingUser.name,
                ...githubData,
            },
        })
        
        return sendRedirect(event, '/protected')
    },
    onError(event, error) {
        console.error('GitHub OAuth error:', error)
        return sendRedirect(event, '/')
    },
})
