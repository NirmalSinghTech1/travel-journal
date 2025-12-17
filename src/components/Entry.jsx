import Geopin from '../assets/pin.png'

export default function Entry(props) {
    return (
        <>
            <div className="entry-container">
                <div className="main-image">
                    <img 
                        src={props.img.src}
                        alt={props.img.alt}
                    />
                </div>
                <div className='sub-container'>
                    <div className="info">
                        <img src={Geopin} alt="location pin icon" width={7} height={10} />
                        <p>{props.location}</p>
                        <a href={props.googleLocationLink} target='_blank'>View on Google Maps</a>
                    </div>
                    <h1 className='title'>{props.title}</h1>
                    <p className='dates'>{props.dates}</p>
                    <p className='text'>{props.text}</p>
                    </div>
            </div>
        </>
    )
}