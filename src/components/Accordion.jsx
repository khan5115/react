import {useState} from "react";
import './Accordion.css';

const Accordion = (props) => {
  const accordionLists = props.accordionContent;
  const [showAccordion, setShowAccordion] = useState(null);
  const accordionClickHandler = (index) => {
    setShowAccordion(prev => prev === index ? null : index);
  }
  const [searchItem, setSearchItem] = useState("");
  const filteredAccordion = accordionLists.filter(accordion => accordion.title.toLowerCase().includes(searchItem))
  return (
    <>
    <div className="search">
      <input type="text" placeholder="Type to search..." 
      onChange={(e) => setSearchItem(e.target.value)} value={searchItem}
      />
    </div>
    <div className="accordionLists">
      {
        filteredAccordion.length > 0 ? filteredAccordion.map((accordion, i) => {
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
        }): "No record found"
      }
    </div>
    </>
  )
}
export default Accordion;
