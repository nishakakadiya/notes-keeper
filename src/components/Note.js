import React from 'react'
import Avatar from './Avatar'
import {FaTimes} from 'react-icons/fa'
const Note = (props) => {

    return (
     <div className="note" > 
            <div>
                <div className="title_label">
                {props.name}
                <div className="close-btn">
                    <FaTimes onClick = {props?.onDelete} />
                </div>   
                </div> 
                <Avatar img={props.img}/>
            </div>
            <div className="set_content" > {props.description}</div>
    </div>
    )
}

export default Note
