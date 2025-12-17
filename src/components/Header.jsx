import globeImg from '../assets/Globe.png'

export default function Header() {
    return (
        <header className='header'>
            <img src={globeImg} alt='Globe Icon' width={24} />
            <p>My Travel Journal</p>
        </header>
    )
}