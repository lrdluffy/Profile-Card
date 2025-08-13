import './App.css'
import ProfileCard from "./components/ProfileCard.tsx";

function App() {
    return (
        <div className='page'>
            <ProfileCard
                name='Strawhat luffy'
                title='Frontend Developer'
                bio='React enthusiast. Building clean UIs and learning every day'
                location='Iran, Tehran'
                links={[
                    {type: 'github', href: 'https://github.com/lrdluffy'},
                ]}
                badges={[
                    'React', 'TypeScript', 'CSS', 'UX'
                ]}
                stats={[
                    {label: 'Repos', value: '16'}
                ]}
            />
        </div>
    )
}

export default App
