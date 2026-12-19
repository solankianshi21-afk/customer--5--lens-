import React from 'react'

import Herotext from './HeroText'
import Arrow from './Arrow'

import 'remixicon/fonts/remixicon.css'
const leftcontent = () => {
    return (
        <div className='w-full md:w-1/4 bg-gray-200 text-black p-6 rounded-lg flex flex-col justify-between gap-6'>
            <Herotext />
            <Arrow />
        </div>
    )
}
export default leftcontent