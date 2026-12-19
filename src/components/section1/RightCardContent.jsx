import React from 'react'

const RightCardContent = (props) => {
    return (
        <div className='absolute flex flex-col justify-between p-8 top-0 left-0 h-full w-full'>
           <h2 className='bg-white text-xl font-semibold rounded-full h-10 w-10 flex justify-center items-center'>{props.id + 1}</h2>
            <div>
                <p className='text-xs textshadow-2xs leading-normal text-white mb-5'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Delectus nemo qui impedit sequi commodi facilis, illum molestiae minima voluptate asperiores voluptatem error. Rem, natus perspiciatis.</p>
                <div className='flex justify-between'>
                    <button style={{ backgroundColor: props.color }} className='font-medium text-white rounded-full py-1 px-8'>{props.tag}</button>
                    <button className='font-medium text-white rounded-full py-1 px-4'><i className="ri-arrow-right-line"></i></button>
                </div>
            </div>
        </div>
    )
}
export default RightCardContent