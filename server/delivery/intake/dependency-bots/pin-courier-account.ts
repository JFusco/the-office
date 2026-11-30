/** The installed app's GitHub account, shared by PR qualification and issue inventory. */
export function pinCourierAccount(user?: { login?: string; id?: number } | null): boolean {
    return user?.login === 'pin-courier[bot]' && user.id === 351979519;
}
