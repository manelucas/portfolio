import React from 'react'
import ProfileImage from '../../assets/profile_photo.png'
const Home = () => {
    return(
        <>
            <section className="row intro-container slide-left">
                <div className="h-100 d-flex flex-column align-items-center justify-content-center gap-3">
                    <div className='pb-3'>
                        <img className="profile-img" loading="lazy" src={ProfileImage} alt="Manuel Lucas"/>
                    </div>
                    <h1 className="main-title">Full Stack Developer</h1>            
                    <span className="d-block author">Manuel Lucas</span>
                    <p className="intro-cta">I take websites and products from first idea to launch.</p>
                    
                </div>
            </section>
        </>
    )
}

export default Home;