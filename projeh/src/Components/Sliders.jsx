import React, { useEffect, useState } from 'react'
import Arrow from './Arrow'
import { DNA } from 'react-loader-spinner'
import Body from './Body'

export default function Sliders() {
    const [heroes, setHeroes] = useState()
    const [currentIndex, setCurrentIndex] = useState()

    useEffect(() => {
        (async () => {
            try {
                const res = await fetch('http://localhost:3001/heroes')
                const data = await res.json()
                setHeroes(data)
                setCurrentIndex(0)
            } catch (error) {

            }
        })()
    }, [])

    const nextSlide = () => {
        setCurrentIndex(currentIndex === heroes.length - 1 ? 0 : currentIndex + 1)
    }
    const prevSlide = () => {
        setCurrentIndex(currentIndex === 0 ? heroes.length - 1 : currentIndex - 1)
    }

    return (
        <div className="slide-container">
            <div className="wrapper">


                {heroes ?
                    <>
                        <Arrow direction={'prev'} handleClick={prevSlide} />
                        <Body hero={heroes[currentIndex]} />
                        <Arrow direction={'next'} handleClick={nextSlide} />
                    </> : <>
                        <div style={{ inset: 0, backdropFilter: "blur(5px)" }}>
                            <DNA />
                        </div>
                    </>}




            </div>
        </div>
    )
}
