import {useState} from "react";
import './Accordion.css';

const Accordion = (props) => {
  const accordionLists = props.accordionContent;
  const [showAccordion, setShowAccordion] = useState(null);
  const accordionClickHandler = (index) => {
    setShowAccordion(prev => prev === index ? null : index);
  }
  return (
    <div className="accordionLists">
      {
        accordionLists.length > 0 && accordionLists.map((accordion, i) => {
          return (
            <div className="accordion" key={i+1}>
              <div className="title" onClick={() => accordionClickHandler(i)}>
                {accordion.title}
              </div>
              <div className="content" style={{display: showAccordion === i ? "block" : "none"}}>
                {accordion.content}
              </div>
            </div>
          )
        })
      }
    </div>
  )
}
export default Accordion;
