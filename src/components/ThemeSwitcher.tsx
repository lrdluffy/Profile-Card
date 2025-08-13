interface ThemeSwitcherProps {
    darkTheme: boolean,
    setDarkTheme: (themeDark: boolean) => void
}

export default function ThemeSwitcher(
    {
        darkTheme,
        setDarkTheme
    }: ThemeSwitcherProps
) {
    return (
        <button className='btn btn-ghost' title='Toggle theme' onClick={() => {
            document.documentElement.setAttribute('data-theme', darkTheme ? 'light' : 'dark')
            setDarkTheme(!darkTheme)
        }}
        >
            {darkTheme ? '🌛' : '🌞'}
        </button>
    )
}