import React from 'react'

import RightCard from './RightCard'
const Rightcontent = (props) => {
    return (
        <div className='h-full flex overflow-x-auto p-6 gap-2 flex-nowrap w-3/4 min-w-0 [&>*]:shrink-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'>
            {props.users.map(function(elem, indx) {
              return <RightCard key={indx} id={indx} img={elem.img} tag={elem.tag} color={elem.color} />
            })}
        </div>
        
    )
}
export default Rightcontent