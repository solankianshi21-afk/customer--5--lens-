import React from 'react'

import Leftcontent from './leftcontent'
import Rightcontent from './rightcontent'
const Page1Content = (props) => {
    return (
        <div className= 'pb-10 pt-5 h-[90vh] flex gap-6 bg-gray-200 px-18'>
            <Leftcontent/>
            <Rightcontent users={props.users}/>
        </div>
    )
}
export default Page1Content
