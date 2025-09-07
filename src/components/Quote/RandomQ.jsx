import { useEffect, useState } from 'react'
import './randomQ.css'

const RandomQ = () => {
    const [advice, setAdvice] = useState(null)

    const fetchAdvice = async () => {
        try {
            const response = await fetch("https://api.adviceslip.com/advice?", { cache: "no-cache" })
            const result = await response.json()
            setAdvice(result.slip)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        fetchAdvice()
    }, [])

    return (
        <div className='box'>
            <h2 className='title'>Random Advice</h2>
            <div className='ul-box'>
                <ul className='element-list'>
                    {advice && (<li key={advice.id}>Advice number <span className='li-span1'>#{advice.id}</span><br /><br />{advice.advice}</li>)}
                </ul>
            </div>
            <button className='btn' onClick={fetchAdvice}>New Advice</button>
        </div>
    )
}

export default RandomQ