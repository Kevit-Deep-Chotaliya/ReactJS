import { useState } from "react"
import { FaChevronDown, FaChevronUp} from "react-icons/fa";

const Accordion = () => {
    return (
        <div>
            {items.map((item, index) => {
                return <div key={index}></div>
            })}
        </div>
    )
}

export default Accordion