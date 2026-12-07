import { useState } from "react"
import { FaChevronDown, FaChevronUp} from "react-icons/fa";

const Accordion = ({ items }) => {
    return (
        <div className="accordion">
            {items.map((item, index) => {
                return <div key={index} className="accordion-item">
                    <button className="accordion-title">
                        {item.title}
                    </button>  
                    <div className="accordion-content">
                        {item.content}
                    </div>
                </div>
            })}
        </div>
    )
}

export default Accordion