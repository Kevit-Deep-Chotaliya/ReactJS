import { useState } from "react"
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const Accordion = ({ items }) => {

    const [openIndex, setOpenIndex] = useState(2);

    return (
        <div className="accordion">
            {items.map((item, index) => {
                return <div key={index} className="accordion-item">
                    <button className="accordion-title">
                        {item.title}
                        <FaChevronDown className="icon-down" />
                    </button>
                    {openIndex === index && <div className="accordion-content">
                        {item.content}
                    </div>}
                </div>
            })}
        </div>
    )
}

export default Accordion