import React from "react"

export default function Accordion() {
  return (
    <>
    <div className="w3-card w3-round">
      <div className="w3-white">
        <button
          onClick={() => {}}
          className="w3-button w3-block w3-white w3-left-align"
        >
          <i className="fa fa-circle-o-notch fa-fw w3-margin-right"></i> My Groups
        </button>
        <button
          onClick={() => {}}
          className="w3-button w3-block w3-white w3-left-align"
        >
          <i className="fa fa-calendar-check-o fa-fw w3-margin-right"></i> My Events
        </button>
        <button
          onClick={() => {}}
          className="w3-button w3-block w3-white w3-left-align"
        >
          <i className="fa fa-users fa-fw w3-margin-right"></i> My Photos
        </button>
      </div>
    </div>
    </>
  )
}
