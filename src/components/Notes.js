import React from 'react'
import Note from './Note'
import Data from '../Data'

const Notes = ({onDelete}) => { 
    
    return (
        <div>     
            {Data.map((singlenote,index) => (
                <Note 
                    id={singlenote.id}
                    key={index}
                    name = {singlenote.name}
                    description = {singlenote.description}
                    img = {singlenote.img}
                    onDelete={() => onDelete(singlenote.id)}
                />
                ))  
            }   
        </div>
    )
}

export default Notes
